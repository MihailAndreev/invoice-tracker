import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmMarkAsUnpaidModalProps {
  invoiceId: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmMarkAsUnpaidModal({
  invoiceId,
  onConfirm,
  onCancel,
}: ConfirmMarkAsUnpaidModalProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        onClick={onCancel}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="w-full max-w-sm rounded-lg bg-white shadow-xl dark:bg-slate-800"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-700">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Mark as Unpaid
            </h2>
            <button
              onClick={onCancel}
              className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            >
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-amber-100 p-3 dark:bg-amber-900/30">
                <AlertTriangle size={24} className="text-amber-600 dark:text-amber-400" />
              </div>
            </div>

            <h3 className="mb-2 text-center text-base font-semibold text-slate-900 dark:text-white">
              Remove Payment Record?
            </h3>

            <p className="mb-6 text-center text-sm text-slate-600 dark:text-slate-400">
              Are you sure you want to mark invoice{' '}
              <span className="font-medium">INV-{invoiceId.substring(0, 8).toUpperCase()}</span>{' '}
              as unpaid? This will remove the payment record.
            </p>
          </div>

          {/* Footer */}
          <div className="flex gap-3 border-t border-slate-200 p-4 dark:border-slate-700">
            <button
              onClick={onCancel}
              className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700 dark:bg-amber-700 dark:hover:bg-amber-600"
            >
              Mark Unpaid
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
