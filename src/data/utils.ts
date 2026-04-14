/**
 * Data Utilities
 * Helper functions for working with data types
 */

import { nanoid } from 'nanoid';
import type {
  Invoice,
  InvoiceItem,
  Product,
  ClientWithType,
  Company,
  Person,
  Client,
} from './types';

// ============================================================================
// Invoice Utilities
// ============================================================================

/**
 * Calculate invoice totals from items
 */
export const calculateInvoiceTotals = (
  items: InvoiceItem[]
): { subtotal: number; vat: number; total: number } => {
  const subtotal = items.reduce((sum, item) => sum + item.valueWithoutVAT, 0);
  const vat = items.reduce((sum, item) => sum + item.vatValue, 0);
  const total = items.reduce((sum, item) => sum + item.valueWithVAT, 0);

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    vat: Math.round(vat * 100) / 100,
    total: Math.round(total * 100) / 100,
  };
};

/**
 * Create invoice item from product
 */
export const createInvoiceItem = (
  product: Product,
  quantity: number,
  vatRate: number = 19
): InvoiceItem => {
  const valueWithoutVAT = Math.round(product.price * quantity * 100) / 100;
  const vatValue = Math.round(valueWithoutVAT * (vatRate / 100) * 100) / 100;
  const valueWithVAT = Math.round((valueWithoutVAT + vatValue) * 100) / 100;

  return {
    id: nanoid(),
    productId: product.id,
    quantity,
    salePrice: product.price,
    valueWithoutVAT,
    vatRate,
    vatValue,
    valueWithVAT,
  };
};

/**
 * Update invoice item quantity and recalculate values
 */
export const updateInvoiceItemQuantity = (
  item: InvoiceItem,
  newQuantity: number
): InvoiceItem => {
  const valueWithoutVAT =
    Math.round(item.salePrice * newQuantity * 100) / 100;
  const vatValue =
    Math.round(valueWithoutVAT * (item.vatRate / 100) * 100) / 100;
  const valueWithVAT = Math.round((valueWithoutVAT + vatValue) * 100) / 100;

  return {
    ...item,
    quantity: newQuantity,
    valueWithoutVAT,
    vatValue,
    valueWithVAT,
  };
};

/**
 * Check if invoice is overdue
 */
export const isInvoiceOverdue = (invoice: Invoice): boolean => {
  if (!invoice.dueDate || invoice.status === 'paid') {
    return false;
  }

  const dueDate = new Date(invoice.dueDate);
  const today = new Date();
  return today > dueDate;
};

/**
 * Format invoice number with prefix
 */
export const formatInvoiceNumber = (invoice: Invoice): string => {
  const date = new Date(invoice.date);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `INV-${year}${month}${day}-${invoice.id.substring(0, 6).toUpperCase()}`;
};

// ============================================================================
// Client Utilities
// ============================================================================

/**
 * Get client name
 */
export const getClientName = (client: Client): string => {
  if ('manager' in client) {
    // Company
    return (client as Company).name;
  }
  // Person
  return (client as Person).name;
};

/**
 * Determine if client is a company
 */
export const isCompanyClient = (client: Client): client is Company => {
  return 'manager' in client;
};

/**
 * Determine if client is a person
 */
export const isPersonClient = (client: Client): client is Person => {
  return 'personalId' in client && !('manager' in client);
};

/**
 * Format client display text
 */
export const formatClientDisplay = (clientWithType: ClientWithType): string => {
  const name = getClientName(clientWithType.data);
  const type = clientWithType.type === 'company' ? '(Company)' : '(Person)';
  return `${name} ${type}`;
};

// ============================================================================
// Currency Utilities
// ============================================================================

/**
 * Format amount with currency
 */
export const formatCurrency = (
  amount: number,
  symbol: string,
  decimals: number = 2
): string => {
  return `${symbol} ${amount.toFixed(decimals)}`;
};

// ============================================================================
// Date Utilities
// ============================================================================

/**
 * Format date to string
 */
export const formatDate = (dateString: string, format: string = 'DD/MM/YYYY'): string => {
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  switch (format) {
    case 'DD/MM/YYYY':
      return `${day}/${month}/${year}`;
    case 'YYYY-MM-DD':
      return `${year}-${month}-${day}`;
    case 'MM/DD/YYYY':
      return `${month}/${day}/${year}`;
    default:
      return dateString;
  }
};

/**
 * Get today's date as ISO string
 */
export const getTodayISOString = (): string => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

/**
 * Add days to date
 */
export const addDaysToDate = (dateString: string, days: number): string => {
  const date = new Date(dateString);
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
};

// ============================================================================
// Search & Filter Utilities
// ============================================================================

/**
 * Search invoices by criteria
 */
export const searchInvoices = (
  invoices: Invoice[],
  query: string
): Invoice[] => {
  const lowerQuery = query.toLowerCase();

  return invoices.filter((invoice) => {
    const clientName =
      'manager' in invoice.recipient
        ? (invoice.recipient as Company).name
        : (invoice.recipient as Person).name;

    return (
      invoice.id.toLowerCase().includes(lowerQuery) ||
      clientName.toLowerCase().includes(lowerQuery) ||
      invoice.notes?.toLowerCase().includes(lowerQuery)
    );
  });
};

/**
 * Filter invoices by status
 */
export const filterInvoicesByStatus = (
  invoices: Invoice[],
  status: Invoice['status']
): Invoice[] => {
  return invoices.filter((invoice) => invoice.status === status);
};

/**
 * Filter invoices by date range
 */
export const filterInvoicesByDateRange = (
  invoices: Invoice[],
  startDate: string,
  endDate: string
): Invoice[] => {
  return invoices.filter((invoice) => {
    return invoice.date >= startDate && invoice.date <= endDate;
  });
};

// ============================================================================
// Statistics Utilities
// ============================================================================

/**
 * Calculate total revenue from invoices
 */
export const calculateTotalRevenue = (invoices: Invoice[]): number => {
  return invoices.reduce((sum, invoice) => sum + invoice.total, 0);
};

/**
 * Calculate total overdue amount
 */
export const calculateOverdueAmount = (invoices: Invoice[]): number => {
  return invoices
    .filter(isInvoiceOverdue)
    .reduce((sum, invoice) => sum + invoice.total, 0);
};

/**
 * Get invoice statistics
 */
export const getInvoiceStatistics = (invoices: Invoice[]): {
  total: number;
  draft: number;
  sent: number;
  paid: number;
  overdue: number;
  totalAmount: number;
  paidAmount: number;
  overdueAmount: number;
} => {
  return {
    total: invoices.length,
    draft: filterInvoicesByStatus(invoices, 'draft').length,
    sent: filterInvoicesByStatus(invoices, 'sent').length,
    paid: filterInvoicesByStatus(invoices, 'paid').length,
    overdue: invoices.filter(isInvoiceOverdue).length,
    totalAmount: calculateTotalRevenue(invoices),
    paidAmount: filterInvoicesByStatus(invoices, 'paid').reduce(
      (sum, inv) => sum + inv.total,
      0
    ),
    overdueAmount: calculateOverdueAmount(invoices),
  };
};
