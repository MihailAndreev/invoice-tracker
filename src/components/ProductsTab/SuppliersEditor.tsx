import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useAppData } from '../../data/AppDataContext';
import type { Supplier } from '../../data/types';
import { SuppliersTable } from './SuppliersTable';
import { SupplierForm } from './SupplierForm';
import { DeleteConfirmation } from './DeleteConfirmation';
import { toast } from 'sonner';
import { nanoid } from 'nanoid';

export const SuppliersEditor = () => {
  const { appData, addSupplier, updateSupplier, deleteSupplier } = useAppData();
  const [editingSupplier, setEditingSupplier] = React.useState<Supplier | null>(null);
  const [deleteConfirm, setDeleteConfirm] = React.useState<Supplier | null>(null);
  const [showForm, setShowForm] = React.useState(false);

  const handleAddClick = () => {
    setEditingSupplier(null);
    setShowForm(true);
  };

  const handleEdit = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setShowForm(true);
  };

  const handleDelete = (supplier: Supplier) => {
    setDeleteConfirm(supplier);
  };

  const handleFormSubmit = (formData: Supplier) => {
    if (editingSupplier) {
      updateSupplier(formData);
      toast.success('Supplier updated successfully');
    } else {
      addSupplier({
        ...formData,
        id: nanoid(),
      });
      toast.success('Supplier added successfully');
    }
    setShowForm(false);
    setEditingSupplier(null);
  };

  const handleDeleteConfirm = () => {
    if (deleteConfirm) {
      deleteSupplier(deleteConfirm.id);
      toast.success('Supplier deleted successfully');
      setDeleteConfirm(null);
    }
  };

  const suppliers = appData?.suppliers || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Suppliers
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your suppliers
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddClick}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <Plus size={20} />
          <span>Add Supplier</span>
        </motion.button>
      </div>

      {/* Suppliers Table */}
      <SuppliersTable
        suppliers={suppliers}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Supplier Form Modal */}
      <SupplierForm
        supplier={editingSupplier}
        isOpen={showForm}
        onSubmit={handleFormSubmit}
        onClose={() => {
          setShowForm(false);
          setEditingSupplier(null);
        }}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmation
        isOpen={deleteConfirm !== null}
        itemName={deleteConfirm?.name || ''}
        itemType="Supplier"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteConfirm(null)}
      />
    </motion.div>
  );
};
