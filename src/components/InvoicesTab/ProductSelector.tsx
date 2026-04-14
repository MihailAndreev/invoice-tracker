import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Check } from 'lucide-react';
import type { Product } from '../../data/types';

interface ProductSelectorProps {
  isOpen: boolean;
  products: Product[];
  selectedProductId?: string;
  onSelect: (product: Product) => void;
  onClose: () => void;
}

export function ProductSelector({
  isOpen,
  products,
  selectedProductId,
  onSelect,
  onClose,
}: ProductSelectorProps) {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredProducts = products.filter((product) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      product.name.toLowerCase().includes(searchLower) ||
      product.description?.toLowerCase().includes(searchLower)
    );
  });

  const handleSelect = (product: Product) => {
    onSelect(product);
    setSearchTerm('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={onClose}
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
                Select Product
              </h2>
              <button
                onClick={onClose}
                className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              >
                <X size={20} />
              </button>
            </div>

            {/* Search */}
            <div className="border-b border-slate-200 p-4 dark:border-slate-700">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-2.5 text-slate-400 dark:text-slate-500"
                />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:placeholder-slate-400"
                  autoFocus
                />
              </div>
            </div>

            {/* Products List */}
            <div className="max-h-96 overflow-y-auto">
              {filteredProducts.length === 0 ? (
                <div className="p-4 text-center text-slate-500 dark:text-slate-400">
                  {searchTerm ? 'No products found' : 'No products available'}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="divide-y divide-slate-200 dark:divide-slate-700"
                >
                  {filteredProducts.map((product, index) => (
                    <motion.button
                      key={product.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.02 }}
                      onClick={() => handleSelect(product)}
                      className="w-full px-4 py-3 text-left hover:bg-blue-50 dark:hover:bg-slate-700"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="font-medium text-slate-900 dark:text-white">
                            {product.name}
                          </div>
                          <div className="mt-1 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                            <span>
                              {product.price} {product.currency}
                            </span>
                            {product.unit && (
                              <>
                                <span>•</span>
                                <span>{product.unit}</span>
                              </>
                            )}
                          </div>
                          {product.description && (
                            <div className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                              {product.description.substring(0, 60)}
                              {product.description.length > 60 ? '...' : ''}
                            </div>
                          )}
                        </div>
                        {selectedProductId === product.id && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="ml-2 mt-1 flex-shrink-0 rounded-full bg-green-100 p-1 dark:bg-green-900"
                          >
                            <Check
                              size={16}
                              className="text-green-600 dark:text-green-400"
                            />
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 p-4 dark:border-slate-700">
              <button
                onClick={onClose}
                className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};