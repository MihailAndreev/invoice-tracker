/**
 * Sample Data Generator
 * Creates initial sample data for the invoice tracker app
 */

import { nanoid } from 'nanoid';
import type {
  Company,
  Person,
  Supplier,
  ProductCategory,
  Product,
  Invoice,
  PaymentMethod,
  InvoicePayment,
  Currency,
  AppSettings,
  AppData,
  ClientWithType,
  InvoiceItem,
} from './types';

// Generate sample currencies
export const sampleCurrencies: Currency[] = [
  {
    id: nanoid(),
    code: 'EUR',
    name: 'Euro',
    symbol: '€',
    description: 'European Union currency',
  },
  {
    id: nanoid(),
    code: 'USD',
    name: 'US Dollar',
    symbol: '$',
    description: 'United States currency',
  },
  {
    id: nanoid(),
    code: 'GBP',
    name: 'British Pound',
    symbol: '£',
    description: 'United Kingdom currency',
  },
  {
    id: nanoid(),
    code: 'CHF',
    name: 'Swiss Franc',
    symbol: 'CHF',
    description: 'Switzerland currency',
  },
  {
    id: nanoid(),
    code: 'PLN',
    name: 'Polish Zloty',
    symbol: 'zł',
    description: 'Poland currency',
  },
];

// Generate sample company profile
export const sampleCompanyProfile: Company = {
  id: nanoid(),
  name: 'TechSolutions GmbH',
  taxId: 'DE123456789',
  address: 'Hauptstraße 42, 10115 Berlin, Germany',
  manager: 'John Smith',
  iban: 'DE89370400440532013000',
  email: 'info@techsolutions.com',
  phone: '+49 30 123456789',
};

// Generate sample app settings
export const sampleAppSettings: AppSettings = {
  id: 'app-settings',
  defaultVATPercentage: 19,
  currencies: sampleCurrencies,
  theme: 'auto',
  language: 'en',
  dateFormat: 'DD/MM/YYYY',
  companyProfileId: sampleCompanyProfile.id,
};

// Generate sample clients (companies and persons)
const sampleCompanyClients: Company[] = [
  {
    id: nanoid(),
    name: 'Acme Corporation',
    taxId: 'DE987654321',
    address: 'Unter den Linden 1, 10117 Berlin, Germany',
    manager: 'Jane Doe',
    iban: 'DE89370400440532013001',
    email: 'contact@acme-corp.com',
    phone: '+49 30 987654321',
  },
  {
    id: nanoid(),
    name: 'Global Industries Ltd.',
    taxId: 'GB123456789',
    address: '10 Downing Street, London, SW1A 2AA, United Kingdom',
    manager: 'Robert Johnson',
    iban: 'GB82WEST12345698765432',
    email: 'info@globalindustries.co.uk',
    phone: '+44 20 7946 0958',
  },
];

const samplePersonClients: Person[] = [
  {
    id: nanoid(),
    name: 'Maria Garcia',
    personalId: 'ES12345678A',
    address: 'Calle Mayor 10, 28001 Madrid, Spain',
    email: 'maria.garcia@email.com',
    phone: '+34 91 123 4567',
  },
  {
    id: nanoid(),
    name: 'Pierre Dubois',
    personalId: 'FR12345678901',
    address: 'Avenue des Champs-Élysées 50, 75008 Paris, France',
    email: 'pierre.dubois@email.fr',
    phone: '+33 1 42 86 82 00',
  },
];

export const sampleClients: ClientWithType[] = [
  ...sampleCompanyClients.map((company) => ({
    id: company.id,
    type: 'company' as const,
    data: company,
  })),
  ...samplePersonClients.map((person) => ({
    id: person.id,
    type: 'person' as const,
    data: person,
  })),
];

// Generate sample suppliers
export const sampleSuppliers: Supplier[] = [
  {
    id: nanoid(),
    name: 'Office Supplies Plus',
    description: 'Office supplies and stationery distributor',
    contactPerson: 'Michael Schmidt',
    phone: '+49 30 555 1234',
    email: 'contact@officesuppliesplus.de',
    address: 'Waldstraße 15, 10551 Berlin, Germany',
    taxId: 'DE111222333',
  },
  {
    id: nanoid(),
    name: 'Tech Hardware Distributors',
    description: 'Hardware and IT equipment supplier',
    contactPerson: 'Sarah Williams',
    phone: '+44 20 7123 4567',
    email: 'sales@techhardware.co.uk',
    address: '45 Oxford Street, London, SW1A 1AA, United Kingdom',
    taxId: 'GB444555666',
  },
  {
    id: nanoid(),
    name: 'EuroLogistics',
    description: 'Shipping and logistics services',
    contactPerson: 'Jan Kowalski',
    phone: '+48 22 123 4567',
    email: 'info@eurologistics.pl',
    address: 'ul. Marszałkowska 1, 00-021 Warszawa, Poland',
    taxId: 'PL777888999',
  },
];

// Generate sample product categories
export const sampleCategories: ProductCategory[] = [
  {
    id: nanoid(),
    name: 'Office Supplies',
    description: 'Paper, pens, folders, and other office materials',
  },
  {
    id: nanoid(),
    name: 'Hardware',
    description: 'Computers, monitors, keyboards, and related equipment',
  },
  {
    id: nanoid(),
    name: 'Software',
    description: 'Software licenses and digital products',
  },
  {
    id: nanoid(),
    name: 'Services',
    description: 'Consulting, support, and service offerings',
  },
];

// Generate sample products
export const sampleProducts: Product[] = [
  {
    id: nanoid(),
    name: 'A4 Paper Pack (500 sheets)',
    price: 5.99,
    currency: 'EUR',
    unit: 'pack',
    supplierId: sampleSuppliers[0].id,
    categoryId: sampleCategories[0].id,
    description: 'High quality white paper',
    sku: 'PAPER-A4-500',
  },
  {
    id: nanoid(),
    name: 'Ballpoint Pen (Box of 50)',
    price: 12.99,
    currency: 'EUR',
    unit: 'box',
    supplierId: sampleSuppliers[0].id,
    categoryId: sampleCategories[0].id,
    description: 'Blue ballpoint pens',
    sku: 'PEN-BALL-50',
  },
  {
    id: nanoid(),
    name: 'Monitor Stand',
    price: 49.99,
    currency: 'EUR',
    unit: 'piece',
    supplierId: sampleSuppliers[1].id,
    categoryId: sampleCategories[1].id,
    description: 'Adjustable monitor stand',
    sku: 'MON-STAND-001',
  },
  {
    id: nanoid(),
    name: 'USB-C Hub',
    price: 89.99,
    currency: 'EUR',
    unit: 'piece',
    supplierId: sampleSuppliers[1].id,
    categoryId: sampleCategories[1].id,
    description: 'Multi-port USB-C hub with HDMI',
    sku: 'USB-HUB-C-001',
  },
  {
    id: nanoid(),
    name: 'Consulting Services (hourly)',
    price: 150.0,
    currency: 'EUR',
    unit: 'hour',
    supplierId: sampleSuppliers[2].id,
    categoryId: sampleCategories[3].id,
    description: 'Professional consulting services',
    sku: 'CONS-HOUR-001',
  },
];

// Generate sample invoice items
const createInvoiceItem = (
  product: Product,
  quantity: number,
  vatRate: number = 19
): InvoiceItem => {
  const valueWithoutVAT = product.price * quantity;
  const vatValue = valueWithoutVAT * (vatRate / 100);
  const valueWithVAT = valueWithoutVAT + vatValue;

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

// Generate sample invoices
export const sampleInvoices: Invoice[] = [
  {
    id: nanoid(),
    date: '2026-03-15',
    dueDate: '2026-04-15',
    issuer: sampleCompanyProfile,
    recipient: sampleCompanyClients[0],
    items: [
      createInvoiceItem(sampleProducts[0], 5),
      createInvoiceItem(sampleProducts[2], 2),
    ],
    subtotal: 5.99 * 5 + 49.99 * 2,
    vat: (5.99 * 5 + 49.99 * 2) * 0.19,
    total: (5.99 * 5 + 49.99 * 2) * 1.19,
    currency: 'EUR',
    notes: 'Invoice for office supplies and equipment',
    status: 'sent',
  },
  {
    id: nanoid(),
    date: '2026-02-20',
    dueDate: '2026-03-20',
    issuer: sampleCompanyProfile,
    recipient: sampleCompanyClients[1],
    items: [
      createInvoiceItem(sampleProducts[3], 1),
      createInvoiceItem(sampleProducts[1], 2),
    ],
    subtotal: 89.99 + 12.99 * 2,
    vat: (89.99 + 12.99 * 2) * 0.19,
    total: (89.99 + 12.99 * 2) * 1.19,
    currency: 'EUR',
    notes: 'Hardware and supplies delivery',
    status: 'paid',
  },
  {
    id: nanoid(),
    date: '2026-04-01',
    issuer: sampleCompanyProfile,
    recipient: samplePersonClients[0],
    items: [createInvoiceItem(sampleProducts[4], 8)],
    subtotal: 150.0 * 8,
    vat: 150.0 * 8 * 0.19,
    total: 150.0 * 8 * 1.19,
    currency: 'EUR',
    notes: 'Consulting services for March',
    status: 'draft',
  },
];

// Generate sample payment methods
export const samplePaymentMethods: PaymentMethod[] = [
  {
    id: nanoid(),
    name: 'Bank Transfer',
    type: 'bank',
    description: 'Transfer via SEPA or international wire',
  },
  {
    id: nanoid(),
    name: 'Credit Card',
    type: 'card',
    description: 'Visa, Mastercard, or American Express',
  },
  {
    id: nanoid(),
    name: 'Cash',
    type: 'cash',
    description: 'Payment in cash',
  },
  {
    id: nanoid(),
    name: 'Cheque',
    type: 'cheque',
    description: 'Payment by cheque',
  },
];

// Generate sample invoice payments
export const sampleInvoicePayments: InvoicePayment[] = [
  {
    id: nanoid(),
    invoiceId: sampleInvoices[1].id,
    datePaid: '2026-03-18',
    amount: sampleInvoices[1].total,
    paymentMethodId: samplePaymentMethods[0].id,
    reference: 'TRANSFER-20260318',
    notes: 'Payment received',
  },
];

// Master sample data object
export const generateSampleAppData = (): AppData => ({
  companyProfile: sampleCompanyProfile,
  appSettings: sampleAppSettings,
  clients: sampleClients,
  suppliers: sampleSuppliers,
  categories: sampleCategories,
  products: sampleProducts,
  invoices: sampleInvoices,
  paymentMethods: samplePaymentMethods,
  invoicePayments: sampleInvoicePayments,
});
