/**
 * Data Layer - TypeScript Type Definitions
 * Central location for all invoice tracker data types
 */

// ============================================================================
// Currency Types
// ============================================================================

export type CurrencyCode = 'EUR' | 'USD' | 'GBP' | 'CHF' | 'PLN';

export interface Currency {
  id: string;
  code: CurrencyCode;
  name: string;
  symbol: string;
  description: string;
}

// ============================================================================
// Company Types
// ============================================================================

export interface Company {
  id: string;
  name: string;
  taxId: string;
  address: string;
  manager: string;
  iban: string;
  email?: string;
  phone?: string;
}

// ============================================================================
// Person Types
// ============================================================================

export interface Person {
  id: string;
  name: string;
  personalId: string;
  address: string;
  email?: string;
  phone?: string;
}

// ============================================================================
// Client Types
// ============================================================================

export type Client = Company | Person;

export interface ClientWithType {
  id: string;
  type: 'company' | 'person';
  data: Client;
}

// ============================================================================
// Supplier Types
// ============================================================================

export interface Supplier {
  id: string;
  name: string;
  description: string;
  contactPerson: string;
  phone: string;
  email: string;
  address?: string;
  taxId?: string;
}

// ============================================================================
// Product Category Types
// ============================================================================

export interface ProductCategory {
  id: string;
  name: string;
  description: string;
}

// ============================================================================
// Product Types
// ============================================================================

export interface Product {
  id: string;
  name: string;
  price: number;
  currency: CurrencyCode;
  unit: string;
  supplierId: string;
  categoryId: string;
  description?: string;
  sku?: string;
}

// ============================================================================
// Invoice Item Types
// ============================================================================

export interface InvoiceItem {
  id: string;
  productId: string;
  quantity: number;
  salePrice: number;
  valueWithoutVAT: number;
  vatRate: number;
  vatValue: number;
  valueWithVAT: number;
}

// ============================================================================
// Invoice Types
// ============================================================================

export interface Invoice {
  id: string;
  date: string; // ISO date string
  dueDate?: string; // ISO date string
  issuer: Company;
  recipient: Client;
  items: InvoiceItem[];
  subtotal: number;
  vat: number;
  total: number;
  currency: CurrencyCode;
  notes?: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
}

// ============================================================================
// Payment Method Types
// ============================================================================

export type PaymentMethodType = 'bank' | 'card' | 'cash' | 'cheque' | 'other';

export interface PaymentMethod {
  id: string;
  name: string;
  type: PaymentMethodType;
  description: string;
}

// ============================================================================
// Invoice Payment Types
// ============================================================================

export interface InvoicePayment {
  id: string;
  invoiceId: string;
  datePaid: string; // ISO date string
  amount: number;
  paymentMethodId: string;
  reference?: string;
  notes?: string;
}

// ============================================================================
// App Settings Types
// ============================================================================

export interface AppSettings {
  id: 'app-settings';
  defaultVATPercentage: number;
  currencies: Currency[];
  theme: 'light' | 'dark' | 'auto';
  language: string;
  dateFormat: string;
  companyProfileId?: string;
}

// ============================================================================
// App State Types
// ============================================================================

export interface AppData {
  companyProfile?: Company;
  appSettings: AppSettings;
  clients: ClientWithType[];
  suppliers: Supplier[];
  categories: ProductCategory[];
  products: Product[];
  invoices: Invoice[];
  paymentMethods: PaymentMethod[];
  invoicePayments: InvoicePayment[];
}
