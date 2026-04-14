/**
 * QUICK REFERENCE - Data Layer Usage Guide
 * Copy and paste examples for common tasks
 */

// ============================================================================
// IMPORTS
// ============================================================================

// 1. Get app data (in any component)
import { useAppData } from './data';

// 2. Use type definitions
import type {
  Invoice,
  Product,
  Client,
  Company,
  Person,
  AppData,
  InvoiceItem,
} from './data';

// 3. Use utility functions
import {
  calculateInvoiceTotals,
  createInvoiceItem,
  formatInvoiceNumber,
  getClientName,
  formatDate,
  searchInvoices,
  getInvoiceStatistics,
} from './data';

// 4. Use storage functions directly (if needed outside React)
import {
  initializeAppData,
  loadAppData,
  saveAppData,
  exportAppData,
} from './data';

// ============================================================================
// COMMON PATTERNS
// ============================================================================

// === PATTERN 1: Read Data ===
function InvoiceListComponent() {
  const { appData, isLoading } = useAppData();

  if (isLoading) return <div>Loading...</div>;
  if (!appData) return <div>No data</div>;

  return (
    <div>
      {appData.invoices.map((invoice) => (
        <div key={invoice.id}>{formatInvoiceNumber(invoice)}</div>
      ))}
    </div>
  );
}

// === PATTERN 2: Add New Item ===
function AddInvoiceForm() {
  const { appData, addInvoice } = useAppData();

  const createNewInvoice = () => {
    const newInvoice: Invoice = {
      id: 'unique-id-here',
      date: new Date().toISOString().split('T')[0],
      issuer: appData!.companyProfile!,
      recipient: appData!.clients[0].data,
      items: [],
      subtotal: 0,
      vat: 0,
      total: 0,
      currency: 'EUR',
      status: 'draft',
    };
    addInvoice(newInvoice);
  };

  return <button onClick={createNewInvoice}>Create Invoice</button>;
}

// === PATTERN 3: Update Item ===
function InvoiceEditor({ invoiceId }: { invoiceId: string }) {
  const { appData, updateInvoice } = useAppData();

  const handleStatusChange = (newStatus: Invoice['status']) => {
    const invoice = appData?.invoices.find((i) => i.id === invoiceId);
    if (invoice) {
      updateInvoice({ ...invoice, status: newStatus });
    }
  };

  return (
    <button onClick={() => handleStatusChange('sent')}>Mark as Sent</button>
  );
}

// === PATTERN 4: Delete Item ===
function InvoiceActions({ invoiceId }: { invoiceId: string }) {
  const { deleteInvoice } = useAppData();

  return (
    <button onClick={() => deleteInvoice(invoiceId)}>Delete Invoice</button>
  );
}

// === PATTERN 5: Calculate Totals ===
function InvoiceItemsList({ items }: { items: InvoiceItem[] }) {
  const { subtotal, vat, total } = calculateInvoiceTotals(items);

  return (
    <div>
      <p>Subtotal: {subtotal}</p>
      <p>VAT: {vat}</p>
      <p>Total: {total}</p>
    </div>
  );
}

// === PATTERN 6: Add Invoice Item ===
function AddProductToInvoice({ invoice }: { invoice: Invoice }) {
  const { appData, updateInvoice } = useAppData();

  const addProduct = (product: Product, quantity: number) => {
    const newItem = createInvoiceItem(product, quantity, 19);
    const updatedItems = [...invoice.items, newItem];
    const totals = calculateInvoiceTotals(updatedItems);

    updateInvoice({
      ...invoice,
      items: updatedItems,
      subtotal: totals.subtotal,
      vat: totals.vat,
      total: totals.total,
    });
  };

  return (
    <button
      onClick={() => {
        if (appData?.products.length) {
          addProduct(appData.products[0], 1);
        }
      }}
    >
      Add Product
    </button>
  );
}

// === PATTERN 7: Search & Filter ===
function SearchInvoices() {
  const { appData } = useAppData();
  const [query, setQuery] = useState('');

  const results = searchInvoices(appData?.invoices || [], query);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
      {results.map((inv) => (
        <div key={inv.id}>{formatInvoiceNumber(inv)}</div>
      ))}
    </div>
  );
}

// === PATTERN 8: Get Statistics ===
function DashboardStats() {
  const { appData } = useAppData();

  const stats = getInvoiceStatistics(appData?.invoices || []);

  return (
    <div>
      <p>Total Invoices: {stats.total}</p>
      <p>Paid: {stats.paid}</p>
      <p>Overdue: {stats.overdue}</p>
      <p>Total Amount: {stats.totalAmount}</p>
      <p>Paid Amount: {stats.paidAmount}</p>
    </div>
  );
}

// === PATTERN 9: Client Display ===
function ClientInfo({ client }: { client: Company | Person }) {
  const name = getClientName(client);
  const isCompany = 'manager' in client;

  return (
    <div>
      <h3>{name}</h3>
      <p>{isCompany ? 'Company' : 'Individual'}</p>
    </div>
  );
}

// === PATTERN 10: Date Formatting ===
function InvoiceDates({ invoice }: { invoice: Invoice }) {
  return (
    <div>
      <p>Date: {formatDate(invoice.date)}</p>
      {invoice.dueDate && <p>Due: {formatDate(invoice.dueDate)}</p>}
    </div>
  );
}

// === PATTERN 11: Export/Import Data ===
function DataBackup() {
  const handleExport = () => {
    exportAppData();
  };

  const handleImport = (file: File) => {
    importAppData(file).then((success) => {
      if (success) {
        alert('Data imported successfully');
      }
    });
  };

  return (
    <div>
      <button onClick={handleExport}>Download Backup</button>
      <input
        type="file"
        accept=".json"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleImport(file);
        }}
      />
    </div>
  );
}

// === PATTERN 12: Company Profile ===
function CompanySettings() {
  const { appData, updateCompanyProfile } = useAppData();

  const updateName = (newName: string) => {
    if (appData?.companyProfile) {
      updateCompanyProfile({
        ...appData.companyProfile,
        name: newName,
      });
    }
  };

  return (
    <input
      value={appData?.companyProfile?.name || ''}
      onChange={(e) => updateName(e.target.value)}
    />
  );
}

// ============================================================================
// COMMON OPERATIONS
// ============================================================================

/**
 * Get product price in specific currency with VAT
 */
function getProductPriceWithVAT(
  product: Product,
  quantity: number = 1,
  vatRate: number = 19
): number {
  const item = createInvoiceItem(product, quantity, vatRate);
  return item.valueWithVAT;
}

/**
 * Check if any invoices are overdue
 */
function hasOverdueInvoices(invoices: Invoice[]): boolean {
  return invoices.some((inv) => {
    if (inv.status === 'paid') return false;
    if (!inv.dueDate) return false;
    return new Date(inv.dueDate) < new Date();
  });
}

/**
 * Get invoices for a specific client
 */
function getClientInvoices(
  invoices: Invoice[],
  clientId: string,
  appData: AppData
): Invoice[] {
  return invoices.filter((inv) => {
    if ('manager' in inv.recipient) {
      return (inv.recipient as Company).id === clientId;
    } else {
      return (inv.recipient as Person).id === clientId;
    }
  });
}

/**
 * Calculate VAT for an amount
 */
function calculateVAT(amount: number, vatRate: number = 19): number {
  return Math.round((amount * vatRate) / 100 * 100) / 100;
}

/**
 * Get supplier by product
 */
function getProductSupplier(
  product: Product,
  appData: AppData
): ReturnType<typeof appData['suppliers']['find']> {
  return appData.suppliers.find((s) => s.id === product.supplierId);
}

/**
 * Get category name
 */
function getCategoryName(
  categoryId: string,
  appData: AppData
): string | undefined {
  return appData.categories.find((c) => c.id === categoryId)?.name;
}

// ============================================================================
// TYPE SAFETY CHECKS
// ============================================================================

/**
 * Ensure Invoice has valid structure before saving
 */
function validateInvoice(invoice: Invoice): boolean {
  return (
    invoice.id &&
    invoice.date &&
    invoice.issuer &&
    invoice.recipient &&
    invoice.items.length > 0 &&
    invoice.total > 0
  );
}

/**
 * Ensure all required fields are present
 */
function isValidProduct(product: Product): boolean {
  return !!(product.id && product.name && product.price && product.supplierId);
}

// ============================================================================
// ERROR HANDLING
// ============================================================================

function SafeDataComponent() {
  const context = useAppData();

  if (!context) {
    return <div>Error: App data context not available</div>;
  }

  if (context.isLoading) {
    return <div>Loading application data...</div>;
  }

  if (context.error) {
    return <div>Error: {context.error}</div>;
  }

  if (!context.appData) {
    return <div>No data available</div>;
  }

  return <div>Data loaded successfully!</div>;
}

// ============================================================================
// NOTES
// ============================================================================

/*
 * KEY POINTS:
 *
 * 1. Always wrap the app in <AppDataProvider>
 * 2. Use useAppData() hook in components
 * 3. Data automatically saves to localStorage
 * 4. IDs are auto-generated with nanoid()
 * 5. Dates are stored as ISO strings (YYYY-MM-DD)
 * 6. All currency amounts are numbers (no strings)
 * 7. VAT calculations are auto-calculated
 * 8. Sample data loads on first app start
 * 9. Use TypeScript types for type safety
 * 10. Export/Import for backup and data migration
 */
