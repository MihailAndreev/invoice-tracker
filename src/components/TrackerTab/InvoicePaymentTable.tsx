import { motion } from 'framer-motion';
import { FileText, CheckCircle, Clock } from 'lucide-react';
import type { Invoice, InvoicePayment, PaymentMethod } from '../../data/types';
import { formatDate, getClientName } from '../../data/utils';

interface InvoicePaymentTableProps {
  invoices: Invoice[];
  paymentMethods: PaymentMethod[];
  isInvoicePaid: (invoiceId: string) => boolean;
  getInvoicePayment: (invoiceId: string) => InvoicePayment | undefined;
  onMarkAsPaid: (invoice: Invoice) => void;
  onMarkAsUnpaid: (invoice: Invoice) => void;
}

export function InvoicePaymentTable({
  invoices,
  paymentMethods,
  isInvoicePaid,
  getInvoicePayment,
  onMarkAsPaid,
  onMarkAsUnpaid,
}: InvoicePaymentTableProps) {
  const getPaymentMethodName = (methodId: string): string => {
    return paymentMethods.find((m) => m.id === methodId)?.name || 'Unknown';
  };

  if (invoices.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border-2 border-dashed border-slate-300 p-12 text-center dark:border-slate-700"
      >
        <FileText size={48} className="mx-auto mb-4 text-slate-400 dark:text-slate-600" />
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          No invoices found
        </h3>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Create an invoice to start tracking payments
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
              Date Paid
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400">
              Payment Method
            </th>
            <th className="px-4 py-3 text-center text-xs font-semibold text-slate-600 dark:text-slate-400">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
          {sortedInvoices.map((invoice, index) => {
            const isPaid = isInvoicePaid(invoice.id);
            const payment = getInvoicePayment(invoice.id);

            return (
              <motion.tr
                key={invoice.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={isPaid ? 'bg-green-50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/30' : 'hover:bg-slate-50 dark:hover:bg-slate-700/50'}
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
                  <div className="flex items-center gap-2">
                    {isPaid ? (
                      <>
                        <CheckCircle size={16} className="text-green-600 dark:text-green-400" />
                        <span className="text-xs font-semibold text-green-600 dark:text-green-400">
                          Paid
                        </span>
                      </>
                    ) : (
                      <>
                        <Clock size={16} className="text-amber-600 dark:text-amber-400" />
                        <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                          Unpaid
                        </span>
                      </>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">
                  {payment ? formatDate(payment.datePaid) : '—'}
                </td>
                <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">
                  {payment ? getPaymentMethodName(payment.paymentMethodId) : '—'}
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-2">
                    {!isPaid ? (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onMarkAsPaid(invoice)}
                        className="rounded-md bg-green-600 px-3 py-1 text-xs font-medium text-white hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600"
                        title="Mark as paid"
                      >
                        Mark Paid
                      </motion.button>
                    ) : (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onMarkAsUnpaid(invoice)}
                        className="rounded-md bg-slate-400 px-3 py-1 text-xs font-medium text-white hover:bg-slate-500 dark:bg-slate-600 dark:hover:bg-slate-500"
                        title="Mark as unpaid"
                      >
                        Mark Unpaid
                      </motion.button>
                    )}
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
