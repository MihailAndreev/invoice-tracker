import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import { nanoid } from 'nanoid';
import { InvoicesTable } from './InvoicesTable';
import { InvoiceForm } from './InvoiceForm';
import { DeleteConfirmation } from '../ClientsTab/DeleteConfirmation';
import { useAppData } from '../../data/AppDataContext';
import type { Invoice } from '../../data/types';

export function InvoicesEditor() {
  const {
    appData,
    addInvoice,
    updateInvoice,
    deleteInvoice,
  } = useAppData();

  if (!appData) return null;

  const { invoices, clients, companyProfile, products } = appData;
  const company = companyProfile || ({} as any);

  const [showForm, setShowForm] = React.useState(false);
  const [editingInvoice, setEditingInvoice] = React.useState<Invoice | null>(null);
  const [deletingInvoice, setDeletingInvoice] = React.useState<Invoice | null>(null);

  const handleAddNew = () => {
    setEditingInvoice(null);
    setShowForm(true);
  };

  const handleEdit = (invoice: Invoice) => {
    setEditingInvoice(invoice);
    setShowForm(true);
  };

  const handleDelete = (invoice: Invoice) => {
    setDeletingInvoice(invoice);
  };

  const handleConfirmDelete = () => {
    if (deletingInvoice) {
      deleteInvoice(deletingInvoice.id);
      setDeletingInvoice(null);
      toast.success('Invoice deleted');
    }
  };

  const handleSaveInvoice = (invoiceData: Omit<Invoice, 'id'>) => {
    try {
      if (editingInvoice) {
        updateInvoice({
          ...invoiceData,
          id: editingInvoice.id,
        });
      } else {
        addInvoice({
          ...invoiceData,
          id: nanoid(),
        });
      }
      setShowForm(false);
      setEditingInvoice(null);
    } catch (error) {
      toast.error('Failed to save invoice');
      console.error(error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Add Button */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Invoices</h2>
          <p className="mt-1 text-SM text-slate-600 dark:text-slate-400">
            Manage your invoices and track payments
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddNew}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600"
        >
          <Plus size={20} />
          New Invoice
        </motion.button>
      </motion.div>

      {/* Invoices Table */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <InvoicesTable
          invoices={invoices}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </motion.div>

      {/* Invoice Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto"
            onClick={() => {
              setShowForm(false);
              setEditingInvoice(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="my-auto w-full max-w-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <InvoiceForm
                invoice={editingInvoice || undefined}
                company={company}
                products={products}
                clients={clients}
                onSave={handleSaveInvoice}
                onClose={() => {
                  setShowForm(false);
                  setEditingInvoice(null);
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deletingInvoice && (
          <DeleteConfirmation
            isOpen={true}
            itemName={`Invoice INV-${deletingInvoice.id.substring(0, 8).toUpperCase()}`}
            itemType="Invoice"
            onConfirm={handleConfirmDelete}
            onCancel={() => setDeletingInvoice(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
