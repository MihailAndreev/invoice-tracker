/**
 * Data Layer - Main Export
 * Central export point for all data layer functionality
 */

// Type Exports
export * from './types';

// Storage Exports
export {
  initializeAppData,
  loadAppData,
  saveAppData,
  clearAppData,
  resetToSampleData,
  exportAppData,
  importAppData,
  getStorageInfo,
} from './storage';

// Context Exports
export { AppDataProvider, useAppData } from './AppDataContext';

// Sample Data Exports
export {
  sampleCompanyProfile,
  sampleAppSettings,
  sampleClients,
  sampleSuppliers,
  sampleCategories,
  sampleProducts,
  sampleInvoices,
  samplePaymentMethods,
  sampleInvoicePayments,
  sampleCurrencies,
  generateSampleAppData,
} from './sampleData';

// Utility Exports
export {
  // Invoice Utilities
  calculateInvoiceTotals,
  createInvoiceItem,
  updateInvoiceItemQuantity,
  isInvoiceOverdue,
  formatInvoiceNumber,
  // Client Utilities
  getClientName,
  isCompanyClient,
  isPersonClient,
  formatClientDisplay,
  // Currency Utilities
  formatCurrency,
  // Date Utilities
  formatDate,
  getTodayISOString,
  addDaysToDate,
  // Search & Filter Utilities
  searchInvoices,
  filterInvoicesByStatus,
  filterInvoicesByDateRange,
  // Statistics Utilities
  calculateTotalRevenue,
  calculateOverdueAmount,
  getInvoiceStatistics,
} from './utils';
