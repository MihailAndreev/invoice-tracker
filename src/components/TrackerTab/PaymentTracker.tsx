import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { nanoid } from 'nanoid';
import { InvoicePaymentTable } from './InvoicePaymentTable';
import { MarkAsPaidModal } from './MarkAsPaidModal';
import { ConfirmMarkAsUnpaidModal } from './ConfirmMarkAsUnpaidModal';
import { useAppData } from '../../data/AppDataContext';
import { isCompanyClient } from '../../data/utils';
import type { Invoice, InvoicePayment } from '../../data/types';

export function PaymentTracker() {
  const {
    appData,
    addInvoicePayment,
    deleteInvoicePayment,
  } = useAppData();

  if (!appData) return null;

  const { invoices, invoicePayments, paymentMethods } = appData;

  const [searchTerm, setSearchTerm] = React.useState('');
  const [markingAsPaidInvoice, setMarkingAsPaidInvoice] = React.useState<Invoice | null>(null);
  const [confirmingUnpaidInvoice, setConfirmingUnpaidInvoice] = React.useState<Invoice | null>(null);

  // Get payment for an invoice (if exists)
  const getInvoicePayment = (invoiceId: string): InvoicePayment | undefined => {
    return invoicePayments.find((p) => p.invoiceId === invoiceId);
  };

  // Check if invoice is paid
  const isInvoicePaid = (invoiceId: string): boolean => {
    return !!getInvoicePayment(invoiceId);
  };

  const handleMarkAsPaid = (invoice: Invoice) => {
    setMarkingAsPaidInvoice(invoice);
  };

  const handleConfirmMarkAsPaid = (datePaid: string, paymentMethodId: string) => {
    if (!markingAsPaidInvoice) return;

    const newPayment: InvoicePayment = {
      id: nanoid(),
      invoiceId: markingAsPaidInvoice.id,
      datePaid,
      amount: markingAsPaidInvoice.total,
      paymentMethodId,
    };

    addInvoicePayment(newPayment);
    setMarkingAsPaidInvoice(null);
    toast.success(`Invoice marked as paid`);
  };

  const handleMarkAsUnpaid = (invoice: Invoice) => {
    setConfirmingUnpaidInvoice(invoice);
  };

  const handleConfirmMarkAsUnpaid = () => {
    if (!confirmingUnpaidInvoice) return;

    const payment = getInvoicePayment(confirmingUnpaidInvoice.id);
    if (payment) {
      deleteInvoicePayment(payment.id);
      setConfirmingUnpaidInvoice(null);
      toast.success('Invoice marked as unpaid');
    }
  };

  // Filter invoices based on search term
  const filteredInvoices = invoices.filter((invoice) => {
    const searchLower = searchTerm.toLowerCase();
    const clientName = isCompanyClient(invoice.recipient)
      ? invoice.recipient.name
      : invoice.recipient.name;

    return (
      invoice.id.toLowerCase().includes(searchLower) ||
      clientName.toLowerCase().includes(searchLower) ||
      invoice.total.toString().includes(searchLower)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Payment Tracker</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Track and manage invoice payments
          </p>
        </div>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="relative">
          <input
            type="text"
            placeholder="Search by invoice ID, client name, or amount..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:placeholder-slate-400"
          />
        </div>
      </motion.div>

      {/* Payment Table */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <InvoicePaymentTable
          invoices={filteredInvoices}
          paymentMethods={paymentMethods}
          isInvoicePaid={isInvoicePaid}
          getInvoicePayment={getInvoicePayment}
          onMarkAsPaid={handleMarkAsPaid}
          onMarkAsUnpaid={handleMarkAsUnpaid}
        />
      </motion.div>

      {/* Mark as Paid Modal */}
      <AnimatePresence>
        {markingAsPaidInvoice && (
          <MarkAsPaidModal
            invoice={markingAsPaidInvoice}
            paymentMethods={paymentMethods}
            onConfirm={handleConfirmMarkAsPaid}
            onClose={() => setMarkingAsPaidInvoice(null)}
          />
        )}
      </AnimatePresence>

      {/* Confirm Mark as Unpaid Modal */}
      <AnimatePresence>
        {confirmingUnpaidInvoice && (
          <ConfirmMarkAsUnpaidModal
            invoiceId={confirmingUnpaidInvoice.id}
            onConfirm={handleConfirmMarkAsUnpaid}
            onCancel={() => setConfirmingUnpaidInvoice(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
