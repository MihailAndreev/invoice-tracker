<!-- Data Layer Documentation -->

# Data Layer Architecture

The Invoice Tracker application uses a centralized data layer (`src/data`) for managing all application state, types, and data persistence.

## Directory Structure

```
src/data/
├── types.ts              # TypeScript type definitions
├── sampleData.ts         # Sample data generator
├── storage.ts            # Local storage management
├── utils.ts              # Data utilities and helpers
├── AppDataContext.tsx    # React Context for global state
├── index.ts              # Main data layer export
└── README.md             # This file
```

## Core Concepts

### 1. Type System (`types.ts`)

All data structures are defined as TypeScript interfaces for type safety:

```typescript
// Currency
export interface Currency {
  id: string;
  code: CurrencyCode; // 'EUR' | 'USD' | 'GBP' | 'CHF' | 'PLN'
  name: string;
  symbol: string;
  description: string;
}

// Company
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

// Person
export interface Person {
  id: string;
  name: string;
  personalId: string;
  address: string;
  email?: string;
  phone?: string;
}

// Client - Can be either Company or Person
export type Client = Company | Person;

// Product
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

// Invoice Item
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

// Invoice
export interface Invoice {
  id: string;
  date: string; // ISO date string
  dueDate?: string;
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

// Payment Method
export interface PaymentMethod {
  id: string;
  name: string;
  type: 'bank' | 'card' | 'cash' | 'cheque' | 'other';
  description: string;
}

// Invoice Payment
export interface InvoicePayment {
  id: string;
  invoiceId: string;
  datePaid: string;
  amount: number;
  paymentMethodId: string;
  reference?: string;
  notes?: string;
}

// App Settings
export interface AppSettings {
  id: 'app-settings';
  defaultVATPercentage: number;
  currencies: Currency[];
  theme: 'light' | 'dark' | 'auto';
  language: string;
  dateFormat: string;
  companyProfileId?: string;
}

// Master App Data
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
```

### 2. Sample Data (`sampleData.ts`)

Sample data is pre-generated and includes:
- Sample company profiles
- Client companies and individuals
- Suppliers with contact information
- Product categories and products
- Sample invoices with items
- Payment methods
- Invoice payments

This ensures the app is never empty on first load.

**Key Examples:**
- 2 company clients + 2 individual clients
- 3 suppliers for products
- 4 product categories
- 5 sample products
- 3 sample invoices at various stages (draft, sent, paid)
- 4 payment method types
- 1 payment record example

### 3. Local Storage Management (`storage.ts`)

The app persists all data to browser's localStorage:

```typescript
// Initialize app data (creates sample data if needed)
initializeAppData(): void

// Load app data from storage
loadAppData(): AppData | null

// Save app data to storage
saveAppData(data: AppData): void

// Clear all data
clearAppData(): void

// Reset to sample data
resetToSampleData(): void

// Export data as JSON file
exportAppData(): void

// Import data from JSON file
importAppData(file: File): Promise<boolean>

// Get storage usage info
getStorageInfo(): { used: number; available: number; percentage: number }
```

**Storage Key:** `invoice-tracker-app-data`

### 4. Data Utilities (`utils.ts`)

Helper functions for common operations:

#### Invoice Utilities
```typescript
calculateInvoiceTotals(items: InvoiceItem[]): { subtotal, vat, total }
createInvoiceItem(product, quantity, vatRate): InvoiceItem
updateInvoiceItemQuantity(item, newQuantity): InvoiceItem
isInvoiceOverdue(invoice): boolean
formatInvoiceNumber(invoice): string
```

#### Client Utilities
```typescript
getClientName(client): string
isCompanyClient(client): boolean
isPersonClient(client): boolean
formatClientDisplay(clientWithType): string
```

#### Currency Utilities
```typescript
formatCurrency(amount, symbol, decimals): string
```

#### Date Utilities
```typescript
formatDate(dateString, format): string
getTodayISOString(): string
addDaysToDate(dateString, days): string
```

#### Search & Filter Utilities
```typescript
searchInvoices(invoices, query): Invoice[]
filterInvoicesByStatus(invoices, status): Invoice[]
filterInvoicesByDateRange(invoices, startDate, endDate): Invoice[]
```

#### Statistics Utilities
```typescript
calculateTotalRevenue(invoices): number
calculateOverdueAmount(invoices): number
getInvoiceStatistics(invoices): {
  total, draft, sent, paid, overdue,
  totalAmount, paidAmount, overdueAmount
}
```

### 5. React Context (`AppDataContext.tsx`)

Global state management using React Context API:

```typescript
<AppDataProvider>
  {/* Your app here */}
</AppDataProvider>
```

**useAppData Hook:**
```typescript
const {
  appData,           // Full app data
  isLoading,         // Loading state
  error,             // Error messages

  // Company
  updateCompanyProfile,

  // Clients
  addClient, updateClient, deleteClient,

  // Suppliers
  addSupplier, updateSupplier, deleteSupplier,

  // Categories
  addCategory, updateCategory, deleteCategory,

  // Products
  addProduct, updateProduct, deleteProduct,

  // Invoices
  addInvoice, updateInvoice, deleteInvoice,

  // Payment Methods
  addPaymentMethod, updatePaymentMethod, deletePaymentMethod,

  // Invoice Payments
  addInvoicePayment, updateInvoicePayment, deleteInvoicePayment,
} = useAppData();
```

## Usage Examples

### Using in Components

```typescript
import { useAppData } from './data';

function MyComponent() {
  const { appData, addInvoice, updateInvoice } = useAppData();

  // Read data
  const invoices = appData?.invoices || [];

  // Add new invoice
  const newInvoice: Invoice = {
    id: nanoid(),
    date: '2026-04-14',
    issuer: appData.companyProfile!,
    recipient: appData.clients[0].data,
    items: [],
    subtotal: 0,
    vat: 0,
    total: 0,
    currency: 'EUR',
    status: 'draft',
  };

  addInvoice(newInvoice);

  return (
    <div>
      {invoices.map((inv) => (
        <div key={inv.id}>{inv.id}</div>
      ))}
    </div>
  );
}
```

### Calculating Invoice Totals

```typescript
import { calculateInvoiceTotals, createInvoiceItem } from './data';

const items = [
  createInvoiceItem(product1, 5, 19),
  createInvoiceItem(product2, 2, 19),
];

const { subtotal, vat, total } = calculateInvoiceTotals(items);
```

### Searching Invoices

```typescript
import { searchInvoices, filterInvoicesByStatus } from './data';

const { appData } = useAppData();

// Search by query
const results = searchInvoices(appData.invoices, 'client name');

// Filter by status
const paidInvoices = filterInvoicesByStatus(appData.invoices, 'paid');

// Get statistics
const stats = getInvoiceStatistics(appData.invoices);
```

## Data Flow

```
App.tsx
  ↓
AppDataProvider (initializes data from localStorage)
  ↓
useAppData hook in components
  ↓
Read/Write data operations
  ↓
Automatic save to localStorage
```

## Data Persistence

- **Initial Load:** `initializeAppData()` checks localStorage
- **Sample Data:** Generated automatically if storage is empty
- **Auto-Save:** Every data mutation automatically saves to localStorage
- **Export/Import:** Full data backup and restore capability
- **Versioning:** Data includes version info for future migrations

## Future Enhancements

- Database backend integration (MongoDB, PostgreSQL, etc.)
- Cloud synchronization
- Multi-device sync
- Data encryption
- Advanced search with full-text indexing
- Data archival system
- Audit logging
- Role-based access control

## Best Practices

1. Always use the `useAppData` hook instead of direct localStorage access
2. Use type-safe data structures defined in `types.ts`
3. Use utility functions from `utils.ts` for calculations
4. Keep component data fetching in effects or at render time
5. Handle loading and error states from context
6. Validate data before saving

## Storage Limits

- **Browser Limit:** ~5-10 MB depending on browser
- **Current Usage:** Sample data ~100 KB
- **Scaling:** Consider backend database for large datasets

## Troubleshooting

### App doesn't load data
Check browser console for errors. Verify localStorage is not disabled.

### Data not persisting
Ensure private/incognito mode is not enabled. Check browser storage quota.

### Corrupted data
Use `resetToSampleData()` to restore or import from backup JSON file.
