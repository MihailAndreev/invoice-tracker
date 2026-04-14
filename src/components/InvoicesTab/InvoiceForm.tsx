import React from 'react';
import { motion } from 'framer-motion';
import { X, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { ClientSelector } from './ClientSelector';
import { InvoiceItemsEditor } from './InvoiceItemsEditor';
import type { Invoice, ClientWithType, Company, Product, InvoiceItem, CurrencyCode } from '../../data/types';
import { getTodayISOString, getClientName } from '../../data/utils';

interface InvoiceFormProps {
  invoice?: Invoice;
  company: Company;
  products: Product[];
  clients: ClientWithType[];
  onSave: (invoice: Omit<Invoice, 'id'>) => void;
  onClose: () => void;
}

type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';

export function InvoiceForm({ invoice, company, products, clients, onSave, onClose }: InvoiceFormProps) {
  // Find the ClientWithType for the invoice recipient (if editing)
  const initialRecipient = invoice
    ? clients.find((c) => c.data === invoice.recipient) || null
    : null;

  const [formData, setFormData] = React.useState({
    date: invoice?.date || getTodayISOString(),
    dueDate: invoice?.dueDate || getTodayISOString(),
    recipient: initialRecipient as ClientWithType | null,
    items: invoice?.items || [],
    currency: (invoice?.currency || 'EUR') as CurrencyCode,
    status: (invoice?.status || 'draft') as InvoiceStatus,
    notes: invoice?.notes || '',
  });

  const [showClientSelector, setShowClientSelector] = React.useState(false);
  const [formErrors, setFormErrors] = React.useState<Record<string, string>>({});

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.date) errors.date = 'Invoice date is required';
    if (!formData.recipient) errors.recipient = 'Client is required';
    if (formData.items.length === 0) errors.items = 'At least one item is required';
    if (!formData.currency) errors.currency = 'Currency is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleClientSelect = (client: ClientWithType) => {
    setFormData({ ...formData, recipient: client });
    setShowClientSelector(false);
  };

  const handleSave = () => {
    if (!validateForm()) return;

    if (!formData.recipient) {
      toast.error('Client is required');
      return;
    }

    // Calculate totals
    const subtotal = formData.items.reduce((sum: number, item: InvoiceItem) => sum + item.valueWithoutVAT, 0);
    const vat = formData.items.reduce((sum: number, item: InvoiceItem) => sum + item.vatValue, 0);
    const total = formData.items.reduce((sum: number, item: InvoiceItem) => sum + item.valueWithVAT, 0);

    const invoiceData: Omit<Invoice, 'id'> = {
      date: formData.date,
      dueDate: formData.dueDate || undefined,
      issuer: company,
      recipient: formData.recipient.data,
      items: formData.items,
      subtotal,
      vat,
      total,
      currency: formData.currency,
      status: formData.status,
      notes: formData.notes || undefined,
    };

    onSave(invoiceData);
    toast.success(invoice ? 'Invoice updated' : 'Invoice created');
  };

  return (
    <>
      <div className="max-h-[90vh] overflow-y-auto space-y-6 rounded-lg bg-white p-6 shadow-xl dark:bg-slate-800">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-700">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {invoice ? 'Edit Invoice' : 'Create Invoice'}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
          >
            <X size={24} />
          </button>
        </div>

        {/* Invoice Header Info */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {/* Invoice Date */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Invoice Date *
            </label>
            <div className="relative mt-1">
              <Calendar className="absolute left-3 top-2.5 text-slate-400" size={18} />
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
              />
            </div>
            {formErrors.date && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{formErrors.date}</p>
            )}
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Due Date
            </label>
            <div className="relative mt-1">
              <Calendar className="absolute left-3 top-2.5 text-slate-400" size={18} />
              <input
                type="date"
                value={formData.dueDate || ''}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
              />
            </div>
          </div>

          {/* Currency */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Currency *
            </label>
            <select
              value={formData.currency}
              onChange={(e) =>
                setFormData({ ...formData, currency: e.target.value as CurrencyCode })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            >
              <option value="EUR">EUR (€)</option>
              <option value="USD">USD ($)</option>
              <option value="GBP">GBP (£)</option>
              <option value="CHF">CHF (Fr)</option>
              <option value="PLN">PLN (zł)</option>
            </select>
            {formErrors.currency && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {formErrors.currency}
              </p>
            )}
          </div>
        </div>

        {/* Recipient Client */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-700/30"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Bill To (Client) *
              </label>
              {formData.recipient ? (
                <div className="mt-2">
                  <p className="font-medium text-slate-900 dark:text-white">
                    {getClientName(formData.recipient.data)}
                  </p>
                  {formData.recipient.type === 'company' && (
                    <>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {(formData.recipient.data as any).address}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {(formData.recipient.data as any).city}, {(formData.recipient.data as any).country}
                      </p>
                      {(formData.recipient.data as any).email && (
                        <p className="text-sm text-blue-600 dark:text-blue-400">
                          {(formData.recipient.data as any).email}
                        </p>
                      )}
                    </>
                  )}
                </div>
              ) : (
                <p className="mt-2 text-slate-500 dark:text-slate-400">No client selected</p>
              )}
            </div>
            <button
              onClick={() => setShowClientSelector(true)}
              className="ml-4 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600"
            >
              {formData.recipient ? 'Change Client' : 'Select Client'}
            </button>
          </div>
          {formErrors.recipient && (
            <p className="mt-2 text-sm text-red-600 dark:text-red-400">{formErrors.recipient}</p>
          )}
        </motion.div>

        {/* Invoice Items */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Invoice Items *
          </label>
          <div className="mt-2">
            <InvoiceItemsEditor
              items={formData.items}
              products={products}
              onItemsChange={(items) => setFormData({ ...formData, items })}
            />
          </div>
          {formErrors.items && (
            <p className="mt-2 text-sm text-red-600 dark:text-red-400">{formErrors.items}</p>
          )}
        </motion.div>

        {/* Status */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value as InvoiceStatus })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            >
              <option value="draft">Draft</option>
              <option value="sent">Sent</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Notes
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Add any additional notes for this invoice..."
            rows={4}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 border-t border-slate-200 pt-6 dark:border-slate-700">
          <button
            onClick={onClose}
            className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600"
          >
            {invoice ? 'Update Invoice' : 'Create Invoice'}
          </button>
        </div>
      </div>

      {/* Client Selector Modal */}
      <ClientSelector
        clients={clients}
        selectedClient={formData.recipient}
        isOpen={showClientSelector}
        onClose={() => setShowClientSelector(false)}
        onSelect={handleClientSelect}
      />
    </>
  );
}
