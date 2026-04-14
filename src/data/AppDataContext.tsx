/**
 * App Data Context Provider
 * Manages global application state using React Context
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type {
  AppData,
  Company,
  ClientWithType,
  Supplier,
  ProductCategory,
  Product,
  Invoice,
  PaymentMethod,
  InvoicePayment,
} from './types';
import {
  initializeAppData,
  loadAppData,
  saveAppData,
} from './storage';

interface AppDataContextType {
  appData: AppData | null;
  isLoading: boolean;
  error: string | null;

  // App Settings
  updateAppSettings: (settings: AppData['appSettings']) => void;

  // Company Profile
  updateCompanyProfile: (profile: Company) => void;

  // Clients
  addClient: (client: ClientWithType) => void;
  updateClient: (client: ClientWithType) => void;
  deleteClient: (clientId: string) => void;

  // Suppliers
  addSupplier: (supplier: Supplier) => void;
  updateSupplier: (supplier: Supplier) => void;
  deleteSupplier: (supplierId: string) => void;

  // Categories
  addCategory: (category: ProductCategory) => void;
  updateCategory: (category: ProductCategory) => void;
  deleteCategory: (categoryId: string) => void;

  // Products
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;

  // Invoices
  addInvoice: (invoice: Invoice) => void;
  updateInvoice: (invoice: Invoice) => void;
  deleteInvoice: (invoiceId: string) => void;

  // Payment Methods
  addPaymentMethod: (method: PaymentMethod) => void;
  updatePaymentMethod: (method: PaymentMethod) => void;
  deletePaymentMethod: (methodId: string) => void;

  // Invoice Payments
  addInvoicePayment: (payment: InvoicePayment) => void;
  updateInvoicePayment: (payment: InvoicePayment) => void;
  deleteInvoicePayment: (paymentId: string) => void;
}

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

interface AppDataProviderProps {
  children: React.ReactNode;
}

export const AppDataProvider: React.FC<AppDataProviderProps> = ({ children }) => {
  const [appData, setAppData] = useState<AppData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize app data on mount
  useEffect(() => {
    try {
      initializeAppData();
      const data = loadAppData();
      setAppData(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load app data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save data whenever it changes
  const saveData = useCallback((newData: AppData) => {
    setAppData(newData);
    saveAppData(newData);
  }, []);

  // App Settings
  const updateAppSettings = useCallback(
    (settings: AppData['appSettings']) => {
      if (!appData) return;
      saveData({ ...appData, appSettings: settings });
    },
    [appData, saveData]
  );

  // Company Profile
  const updateCompanyProfile = useCallback(
    (profile: Company) => {
      if (!appData) return;
      saveData({ ...appData, companyProfile: profile });
    },
    [appData, saveData]
  );

  // Clients
  const addClient = useCallback(
    (client: ClientWithType) => {
      if (!appData) return;
      saveData({
        ...appData,
        clients: [...appData.clients, client],
      });
    },
    [appData, saveData]
  );

  const updateClient = useCallback(
    (client: ClientWithType) => {
      if (!appData) return;
      saveData({
        ...appData,
        clients: appData.clients.map((c) => (c.id === client.id ? client : c)),
      });
    },
    [appData, saveData]
  );

  const deleteClient = useCallback(
    (clientId: string) => {
      if (!appData) return;
      saveData({
        ...appData,
        clients: appData.clients.filter((c) => c.id !== clientId),
      });
    },
    [appData, saveData]
  );

  // Suppliers
  const addSupplier = useCallback(
    (supplier: Supplier) => {
      if (!appData) return;
      saveData({
        ...appData,
        suppliers: [...appData.suppliers, supplier],
      });
    },
    [appData, saveData]
  );

  const updateSupplier = useCallback(
    (supplier: Supplier) => {
      if (!appData) return;
      saveData({
        ...appData,
        suppliers: appData.suppliers.map((s) => (s.id === supplier.id ? supplier : s)),
      });
    },
    [appData, saveData]
  );

  const deleteSupplier = useCallback(
    (supplierId: string) => {
      if (!appData) return;
      saveData({
        ...appData,
        suppliers: appData.suppliers.filter((s) => s.id !== supplierId),
      });
    },
    [appData, saveData]
  );

  // Categories
  const addCategory = useCallback(
    (category: ProductCategory) => {
      if (!appData) return;
      saveData({
        ...appData,
        categories: [...appData.categories, category],
      });
    },
    [appData, saveData]
  );

  const updateCategory = useCallback(
    (category: ProductCategory) => {
      if (!appData) return;
      saveData({
        ...appData,
        categories: appData.categories.map((c) =>
          c.id === category.id ? category : c
        ),
      });
    },
    [appData, saveData]
  );

  const deleteCategory = useCallback(
    (categoryId: string) => {
      if (!appData) return;
      saveData({
        ...appData,
        categories: appData.categories.filter((c) => c.id !== categoryId),
      });
    },
    [appData, saveData]
  );

  // Products
  const addProduct = useCallback(
    (product: Product) => {
      if (!appData) return;
      saveData({
        ...appData,
        products: [...appData.products, product],
      });
    },
    [appData, saveData]
  );

  const updateProduct = useCallback(
    (product: Product) => {
      if (!appData) return;
      saveData({
        ...appData,
        products: appData.products.map((p) => (p.id === product.id ? product : p)),
      });
    },
    [appData, saveData]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      if (!appData) return;
      saveData({
        ...appData,
        products: appData.products.filter((p) => p.id !== productId),
      });
    },
    [appData, saveData]
  );

  // Invoices
  const addInvoice = useCallback(
    (invoice: Invoice) => {
      if (!appData) return;
      saveData({
        ...appData,
        invoices: [...appData.invoices, invoice],
      });
    },
    [appData, saveData]
  );

  const updateInvoice = useCallback(
    (invoice: Invoice) => {
      if (!appData) return;
      saveData({
        ...appData,
        invoices: appData.invoices.map((i) => (i.id === invoice.id ? invoice : i)),
      });
    },
    [appData, saveData]
  );

  const deleteInvoice = useCallback(
    (invoiceId: string) => {
      if (!appData) return;
      saveData({
        ...appData,
        invoices: appData.invoices.filter((i) => i.id !== invoiceId),
      });
    },
    [appData, saveData]
  );

  // Payment Methods
  const addPaymentMethod = useCallback(
    (method: PaymentMethod) => {
      if (!appData) return;
      saveData({
        ...appData,
        paymentMethods: [...appData.paymentMethods, method],
      });
    },
    [appData, saveData]
  );

  const updatePaymentMethod = useCallback(
    (method: PaymentMethod) => {
      if (!appData) return;
      saveData({
        ...appData,
        paymentMethods: appData.paymentMethods.map((m) =>
          m.id === method.id ? method : m
        ),
      });
    },
    [appData, saveData]
  );

  const deletePaymentMethod = useCallback(
    (methodId: string) => {
      if (!appData) return;
      saveData({
        ...appData,
        paymentMethods: appData.paymentMethods.filter((m) => m.id !== methodId),
      });
    },
    [appData, saveData]
  );

  // Invoice Payments
  const addInvoicePayment = useCallback(
    (payment: InvoicePayment) => {
      if (!appData) return;
      saveData({
        ...appData,
        invoicePayments: [...appData.invoicePayments, payment],
      });
    },
    [appData, saveData]
  );

  const updateInvoicePayment = useCallback(
    (payment: InvoicePayment) => {
      if (!appData) return;
      saveData({
        ...appData,
        invoicePayments: appData.invoicePayments.map((p) =>
          p.id === payment.id ? payment : p
        ),
      });
    },
    [appData, saveData]
  );

  const deleteInvoicePayment = useCallback(
    (paymentId: string) => {
      if (!appData) return;
      saveData({
        ...appData,
        invoicePayments: appData.invoicePayments.filter((p) => p.id !== paymentId),
      });
    },
    [appData, saveData]
  );

  const value: AppDataContextType = {
    appData,
    isLoading,
    error,
    updateAppSettings,
    updateCompanyProfile,
    addClient,
    updateClient,
    deleteClient,
    addSupplier,
    updateSupplier,
    deleteSupplier,
    addCategory,
    updateCategory,
    deleteCategory,
    addProduct,
    updateProduct,
    deleteProduct,
    addInvoice,
    updateInvoice,
    deleteInvoice,
    addPaymentMethod,
    updatePaymentMethod,
    deletePaymentMethod,
    addInvoicePayment,
    updateInvoicePayment,
    deleteInvoicePayment,
  };

  return (
    <AppDataContext.Provider value={value}>
      {children}
    </AppDataContext.Provider>
  );
};

/**
 * Hook to use app data context
 */
export const useAppData = (): AppDataContextType => {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData must be used within AppDataProvider');
  }
  return context;
};
