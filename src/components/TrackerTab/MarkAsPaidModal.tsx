import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar } from 'lucide-react';
import type { Invoice, PaymentMethod } from '../../data/types';
import { getTodayISOString, formatDate } from '../../data/utils';

interface MarkAsPaidModalProps {
  invoice: Invoice;
  paymentMethods: PaymentMethod[];
  onConfirm: (datePaid: string, paymentMethodId: string) => void;
  onClose: () => void;
}

export function MarkAsPaidModal({
  invoice,
  paymentMethods,
  onConfirm,
  onClose,
}: MarkAsPaidModalProps) {
  const [datePaid, setDatePaid] = React.useState(getTodayISOString());
  const [paymentMethodId, setPaymentMethodId] = React.useState(
    paymentMethods.length > 0 ? paymentMethods[0].id : ''
  );
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const validateForm = () => {
    const formErrors: Record<string, string> = {};

    if (!datePaid) formErrors.datePaid = 'Payment date is required';
    if (!paymentMethodId) formErrors.paymentMethodId = 'Payment method is required';

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleConfirm = () => {
    if (!validateForm()) return;
    onConfirm(datePaid, paymentMethodId);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="w-full max-w-md rounded-lg bg-white shadow-xl dark:bg-slate-800"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-700">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Mark Invoice as Paid
            </h2>
            <button
              onClick={onClose}
              className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            >
              <X size={20} />
            </button>
          </div>

          {/* Invoice Info */}
          <div className="border-b border-slate-200 p-4 dark:border-slate-700">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Invoice #:</span>
                <span className="font-medium text-slate-900 dark:text-white">
                  INV-{invoice.id.substring(0, 8).toUpperCase()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Amount:</span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {invoice.total.toFixed(2)} {invoice.currency}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Invoice Date:</span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {formatDate(invoice.date)}
                </span>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <div className="space-y-4 p-4">
            {/* Payment Date */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Date Paid *
              </label>
              <div className="relative mt-1">
                <Calendar className="absolute left-3 top-2.5 text-slate-400" size={18} />
                <input
                  type="date"
                  value={datePaid}
                  onChange={(e) => setDatePaid(e.target.value)}
                  className={`w-full rounded-lg border bg-white py-2 pl-10 pr-3 text-slate-900 focus:outline-none focus:ring-2 dark:bg-slate-700 dark:text-white ${
                    errors.datePaid
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-slate-300 focus:ring-blue-500 dark:border-slate-600'
                  }`}
                />
              </div>
              {errors.datePaid && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.datePaid}</p>
              )}
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Payment Method *
              </label>
              <select
                value={paymentMethodId}
                onChange={(e) => setPaymentMethodId(e.target.value)}
                className={`mt-1 w-full rounded-lg border px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 dark:bg-slate-700 dark:text-white ${
                  errors.paymentMethodId
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-slate-300 focus:ring-blue-500 dark:border-slate-600'
                }`}
              >
                <option value="">Select payment method</option>
                {paymentMethods.map((method) => (
                  <option key={method.id} value={method.id}>
                    {method.name} ({method.type})
                  </option>
                ))}
              </select>
              {errors.paymentMethodId && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.paymentMethodId}
                </p>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-3 border-t border-slate-200 p-4 dark:border-slate-700">
            <button
              onClick={onClose}
              className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600"
            >
              Mark as Paid
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
