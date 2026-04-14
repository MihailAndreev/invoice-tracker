import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { nanoid } from 'nanoid';
import { toast } from 'sonner';
import type { InvoiceItem, Product } from '../../data/types';

interface InvoiceItemsEditorProps {
  items: InvoiceItem[];
  products: Product[];
  onItemsChange: (items: InvoiceItem[]) => void;
}

interface ItemFormData {
  productId: string;
  quantity: number;
  salePrice: number;
  vatRate: number;
}

export function InvoiceItemsEditor({
  items,
  products,
  onItemsChange,
}: InvoiceItemsEditorProps) {
  const [showForm, setShowForm] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [formData, setFormData] = React.useState<ItemFormData>({
    productId: '',
    quantity: 1,
    salePrice: 0,
    vatRate: 0.21,
  });
  const [formErrors, setFormErrors] = React.useState<Record<string, string>>({});

  const getProductName = (productId: string) => {
    return products.find((p) => p.id === productId)?.name || 'Unknown Product';
  };

  const calculateItemValues = (data: ItemFormData) => {
    const valueWithoutVAT = data.quantity * data.salePrice;
    const vatValue = valueWithoutVAT * data.vatRate;
    const valueWithVAT = valueWithoutVAT + vatValue;

    return {
      valueWithoutVAT,
      vatValue,
      valueWithVAT,
    };
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.productId) errors.productId = 'Product is required';
    if (formData.quantity <= 0) errors.quantity = 'Quantity must be greater than 0';
    if (formData.salePrice < 0) errors.salePrice = 'Price cannot be negative';
    if (formData.vatRate < 0 || formData.vatRate > 1)
      errors.vatRate = 'VAT rate must be between 0 and 1';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddItem = () => {
    if (!validateForm()) return;

    const values = calculateItemValues(formData);
    const newItem: InvoiceItem = {
      id: nanoid(),
      productId: formData.productId,
      quantity: formData.quantity,
      salePrice: formData.salePrice,
      valueWithoutVAT: values.valueWithoutVAT,
      vatRate: formData.vatRate,
      vatValue: values.vatValue,
      valueWithVAT: values.valueWithVAT,
    };

    onItemsChange([...items, newItem]);
    setFormData({ productId: '', quantity: 1, salePrice: 0, vatRate: 0.21 });
    setShowForm(false);
    toast.success('Item added to invoice');
  };

  const handleEditItem = () => {
    if (!editingId || !validateForm()) return;

    const values = calculateItemValues(formData);
    const updatedItems = items.map((item) =>
      item.id === editingId
        ? {
            ...item,
            productId: formData.productId,
            quantity: formData.quantity,
            salePrice: formData.salePrice,
            valueWithoutVAT: values.valueWithoutVAT,
            vatRate: formData.vatRate,
            vatValue: values.vatValue,
            valueWithVAT: values.valueWithVAT,
          }
        : item
    );

    onItemsChange(updatedItems);
    setEditingId(null);
    setFormData({ productId: '', quantity: 1, salePrice: 0, vatRate: 0.21 });
    setShowForm(false);
    toast.success('Item updated');
  };

  const handleDeleteItem = (itemId: string) => {
    onItemsChange(items.filter((item) => item.id !== itemId));
    toast.success('Item removed from invoice');
  };

  const handleEditClick = (item: InvoiceItem) => {
    setFormData({
      productId: item.productId,
      quantity: item.quantity,
      salePrice: item.salePrice,
      vatRate: item.vatRate,
    });
    setEditingId(item.id);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ productId: '', quantity: 1, salePrice: 0, vatRate: 0.21 });
    setFormErrors({});
  };

  const totalSubtotal = items.reduce((sum, item) => sum + item.valueWithoutVAT, 0);
  const totalVAT = items.reduce((sum, item) => sum + item.vatValue, 0);
  const totalValue = items.reduce((sum, item) => sum + item.valueWithVAT, 0);

  return (
    <div className="space-y-4">
      {/* Items Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
        <table className="w-full">
          <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400">
                Product
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400">
                Qty
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400">
                Price
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400">
                VAT
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400">
                Subtotal
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400">
                Total
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-slate-600 dark:text-slate-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-slate-500 dark:text-slate-400"
                >
                  No items added yet
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <td className="px-4 py-3 text-sm font-medium text-slate-900 dark:text-white">
                    {getProductName(item.productId)}
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-slate-600 dark:text-slate-400">
                    {item.quantity}
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-slate-600 dark:text-slate-400">
                    {item.salePrice.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-slate-600 dark:text-slate-400">
                    {(item.vatRate * 100).toFixed(0)}%
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-medium text-slate-900 dark:text-white">
                    {item.valueWithoutVAT.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-medium text-slate-900 dark:text-white">
                    {item.valueWithVAT.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleEditClick(item)}
                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Totals Summary */}
      {items.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-end gap-8 rounded-lg bg-slate-50 p-4 dark:bg-slate-800"
        >
          <div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Subtotal</div>
            <div className="text-lg font-semibold text-slate-900 dark:text-white">
              {totalSubtotal.toFixed(2)}
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-600 dark:text-slate-400">VAT</div>
            <div className="text-lg font-semibold text-slate-900 dark:text-white">
              {totalVAT.toFixed(2)}
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Total</div>
            <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
              {totalValue.toFixed(2)}
            </div>
          </div>
        </motion.div>
      )}

      {/* Add Item Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => {
          setFormData({ productId: '', quantity: 1, salePrice: 0, vatRate: 0.21 });
          setEditingId(null);
          setShowForm(true);
          setFormErrors({});
        }}
        className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-blue-300 px-4 py-3 text-sm font-medium text-blue-600 hover:border-blue-400 hover:bg-blue-50 dark:border-blue-800 dark:text-blue-400 dark:hover:bg-blue-900/20"
      >
        <Plus size={18} />
        Add Item
      </motion.button>

      {/* Item Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={handleCloseForm}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md rounded-lg bg-white shadow-xl dark:bg-slate-800"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-700">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {editingId ? 'Edit Item' : 'Add Item'}
                </h2>
                <button
                  onClick={handleCloseForm}
                  className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Form Content */}
              <div className="space-y-4 p-4">
                {/* Product Selector */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Product *
                  </label>
                  <select
                    value={formData.productId}
                    onChange={(e) =>
                      setFormData({ ...formData, productId: e.target.value })
                    }
                    className={`mt-1 w-full rounded-lg border px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 dark:bg-slate-700 dark:text-white ${
                      formErrors.productId
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-slate-300 focus:ring-blue-500 dark:border-slate-600'
                    }`}
                  >
                    <option value="">Select a product</option>
                    {products.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name} ({product.price} {product.currency})
                      </option>
                    ))}
                  </select>
                  {formErrors.productId && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {formErrors.productId}
                    </p>
                  )}
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    value={formData.quantity}
                    onChange={(e) =>
                      setFormData({ ...formData, quantity: parseFloat(e.target.value) || 0 })
                    }
                    className={`mt-1 w-full rounded-lg border px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 dark:bg-slate-700 dark:text-white ${
                      formErrors.quantity
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-slate-300 focus:ring-blue-500 dark:border-slate-600'
                    }`}
                  />
                  {formErrors.quantity && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {formErrors.quantity}
                    </p>
                  )}
                </div>

                {/* Sale Price */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Sale Price *
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.salePrice}
                    onChange={(e) =>
                      setFormData({ ...formData, salePrice: parseFloat(e.target.value) || 0 })
                    }
                    className={`mt-1 w-full rounded-lg border px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 dark:bg-slate-700 dark:text-white ${
                      formErrors.salePrice
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-slate-300 focus:ring-blue-500 dark:border-slate-600'
                    }`}
                  />
                  {formErrors.salePrice && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {formErrors.salePrice}
                    </p>
                  )}
                </div>

                {/* VAT Rate */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    VAT Rate (0-1) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="1"
                    step="0.01"
                    value={formData.vatRate}
                    onChange={(e) =>
                      setFormData({ ...formData, vatRate: parseFloat(e.target.value) || 0 })
                    }
                    className={`mt-1 w-full rounded-lg border px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 dark:bg-slate-700 dark:text-white ${
                      formErrors.vatRate
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-slate-300 focus:ring-blue-500 dark:border-slate-600'
                    }`}
                  />
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Common rates: 0.21 (21%), 0.13 (13%), 0.06 (6%), 0 (0%)
                  </p>
                  {formErrors.vatRate && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {formErrors.vatRate}
                    </p>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="flex gap-3 border-t border-slate-200 p-4 dark:border-slate-700">
                <button
                  onClick={handleCloseForm}
                  className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  onClick={editingId ? handleEditItem : handleAddItem}
                  className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600"
                >
                  {editingId ? 'Update Item' : 'Add Item'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
