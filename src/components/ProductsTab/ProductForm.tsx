import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { Product, ProductCategory, Supplier, CurrencyCode } from '../../data/types';
import { CategorySelector } from './CategorySelector';
import { SupplierSelector } from './SupplierSelector';

interface ProductFormProps {
  product: Product | null;
  isOpen: boolean;
  categories: ProductCategory[];
  suppliers: Supplier[];
  onSubmit: (product: Product) => void;
  onClose: () => void;
}

interface FormState {
  name: string;
  categoryId: string;
  supplierId: string;
  price: string;
  currency: CurrencyCode;
  unit: string;
  description: string;
}

export const ProductForm = ({
  product,
  isOpen,
  categories,
  suppliers,
  onSubmit,
  onClose,
}: ProductFormProps) => {
  const [formData, setFormData] = React.useState<FormState>({
    name: product?.name || '',
    categoryId: product?.categoryId || '',
    supplierId: product?.supplierId || '',
    price: product?.price.toString() || '',
    currency: product?.currency || 'EUR',
    unit: product?.unit || '',
    description: product?.description || '',
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [showSupplierModal, setShowSupplierModal] = React.useState(false);

  React.useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        categoryId: product.categoryId,
        supplierId: product.supplierId,
        price: product.price.toString(),
        currency: product.currency,
        unit: product.unit,
        description: product.description || '',
      });
    } else {
      setFormData({
        name: '',
        categoryId: '',
        supplierId: '',
        price: '',
        currency: 'EUR',
        unit: '',
        description: '',
      });
    }
  }, [product, isOpen]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleCategorySelect = (category: ProductCategory | null) => {
    setFormData((prev) => ({ ...prev, categoryId: category?.id || '' }));
    if (errors.categoryId) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.categoryId;
        return newErrors;
      });
    }
  };

  const handleSupplierSelect = (supplier: Supplier | null) => {
    setFormData((prev) => ({ ...prev, supplierId: supplier?.id || '' }));
    if (errors.supplierId) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.supplierId;
        return newErrors;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }
    if (!formData.categoryId) {
      newErrors.categoryId = 'Category is required';
    }
    if (!formData.supplierId) {
      newErrors.supplierId = 'Supplier is required';
    }
    if (!formData.price.trim()) {
      newErrors.price = 'Unit price is required';
    } else if (isNaN(parseFloat(formData.price))) {
      newErrors.price = 'Unit price must be a valid number';
    }
    if (!formData.unit.trim()) {
      newErrors.unit = 'Unit of measure is required';
    }

    if (Object.keys(newErrors).length === 0) {
      onSubmit({
        id: product?.id || `product_${Date.now()}`,
        name: formData.name,
        categoryId: formData.categoryId,
        supplierId: formData.supplierId,
        price: parseFloat(formData.price),
        currency: formData.currency,
        unit: formData.unit,
        description: formData.description || undefined,
      });
    }

    setErrors(newErrors);
  };

  if (!isOpen) return null;

  const selectedCategory = categories.find((c) => c.id === formData.categoryId) || null;
  const selectedSupplier = suppliers.find((s) => s.id === formData.supplierId) || null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-lg w-full mx-4 p-8 max-h-[90vh] overflow-y-auto"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {product ? 'Edit Product' : 'Add Product'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                Product Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="e.g., Wireless Mouse"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                Category <span className="text-red-500">*</span>
              </label>
              <CategorySelector
                categories={categories}
                selectedCategory={selectedCategory}
                onSelect={handleCategorySelect}
              />
              {errors.categoryId && (
                <p className="text-red-500 text-sm mt-1">{errors.categoryId}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                Supplier <span className="text-red-500">*</span>
              </label>
              <button
                type="button"
                onClick={() => setShowSupplierModal(true)}
                className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white text-left ${
                  errors.supplierId ? 'border-red-500' : 'border-gray-300'
                } hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500`}
              >
                {selectedSupplier ? (
                  <span>
                    <strong>{selectedSupplier.name}</strong>
                    <span className="text-gray-500 text-sm ml-2">
                      ({selectedSupplier.contactPerson})
                    </span>
                  </span>
                ) : (
                  <span className="text-gray-500">Select a supplier...</span>
                )}
              </button>
              {errors.supplierId && (
                <p className="text-red-500 text-sm mt-1">{errors.supplierId}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                  Unit Price <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="price"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.price ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="0.00"
                />
                {errors.price && (
                  <p className="text-red-500 text-sm mt-1">{errors.price}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                  Currency <span className="text-red-500">*</span>
                </label>
                <select
                  name="currency"
                  value={formData.currency}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="EUR">EUR</option>
                  <option value="USD">USD</option>
                  <option value="GBP">GBP</option>
                  <option value="CHF">CHF</option>
                  <option value="PLN">PLN</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                Unit of Measure <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="unit"
                value={formData.unit}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.unit ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="e.g., piece, kg, meter"
              />
              {errors.unit && (
                <p className="text-red-500 text-sm mt-1">{errors.unit}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Optional product description"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                {product ? 'Update' : 'Add'} Product
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>

        {/* Supplier Selector Modal */}
        <SupplierSelector
          suppliers={suppliers}
          selectedSupplier={selectedSupplier}
          isOpen={showSupplierModal}
          onSelect={handleSupplierSelect}
          onClose={() => setShowSupplierModal(false)}
        />
      </motion.div>
    </AnimatePresence>
  );
};
