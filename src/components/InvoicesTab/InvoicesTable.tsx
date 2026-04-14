import { motion } from 'framer-motion';
import { Edit2, Trash2, FileText } from 'lucide-react';
import type { Invoice } from '../../data/types';
import { formatDate, getClientName } from '../../data/utils';

interface InvoicesTableProps {
  invoices: Invoice[];
  onEdit: (invoice: Invoice) => void;
  onDelete: (invoice: Invoice) => void;
}

const statusColors: Record<string, { bg: string; text: string; badge: string }> = {
  draft: {
    bg: 'bg-gray-50 dark:bg-gray-900/30',
    text: 'text-gray-600 dark:text-gray-400',
    badge: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
  },
  sent: {
    bg: 'bg-blue-50 dark:bg-blue-900/30',
    text: 'text-blue-600 dark:text-blue-400',
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-200',
  },
  paid: {
    bg: 'bg-green-50 dark:bg-green-900/30',
    text: 'text-green-600 dark:text-green-400',
    badge: 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200',
  },
  overdue: {
    bg: 'bg-red-50 dark:bg-red-900/30',
    text: 'text-red-600 dark:text-red-400',
    badge: 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-200',
  },
  cancelled: {
    bg: 'bg-slate-50 dark:bg-slate-900/30',
    text: 'text-slate-600 dark:text-slate-400',
    badge: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200',
  },
};

const statusLabels: Record<string, string> = {
  draft: 'Draft',
  sent: 'Sent',
  paid: 'Paid',
  overdue: 'Overdue',
  cancelled: 'Cancelled',
};

export function InvoicesTable({ invoices, onEdit, onDelete }: InvoicesTableProps) {
  if (invoices.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border-2 border-dashed border-slate-300 p-12 text-center dark:border-slate-700"
      >
        <FileText
          size={48}
          className="mx-auto mb-4 text-slate-400 dark:text-slate-600"
        />
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          No invoices yet
        </h3>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Create your first invoice to get started
        </p>
      </motion.div>
    );
  }

  const sortedInvoices = [...invoices].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
      <table className="w-full">
        <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400">
              Date
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400">
              Invoice #
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400">
              Client
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400">
              Amount
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400">
              Status
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400">
              Due Date
            </th>
            <th className="px-4 py-3 text-center text-xs font-semibold text-slate-600 dark:text-slate-400">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
          {sortedInvoices.map((invoice, index) => {
            const colors = statusColors[invoice.status];
            return (
              <motion.tr
                key={invoice.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`hover:bg-slate-50 dark:hover:bg-slate-700/50 ${colors.bg}`}
              >
                <td className="px-4 py-3 text-sm font-medium text-slate-900 dark:text-white">
                  {formatDate(invoice.date)}
                </td>
                <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">
                  INV-{invoice.id.substring(0, 8).toUpperCase()}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-slate-900 dark:text-white">
                  {getClientName(invoice.recipient)}
                </td>
                <td className="px-4 py-3 text-right text-sm font-semibold text-slate-900 dark:text-white">
                  {invoice.total.toFixed(2)} {invoice.currency}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${colors.badge}`}
                  >
                    {statusLabels[invoice.status] || invoice.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">
                  {invoice.dueDate ? formatDate(invoice.dueDate) : '—'}
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onEdit(invoice)}
                      className="rounded p-1.5 text-blue-600 hover:bg-blue-100 dark:text-blue-400 dark:hover:bg-blue-900/30"
                      title="Edit invoice"
                    >
                      <Edit2 size={16} />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onDelete(invoice)}
                      className="rounded p-1.5 text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-900/30"
                      title="Delete invoice"
                    >
                      <Trash2 size={16} />
                    </motion.button>
                  </div>
                </td>
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
