import React from 'react';
import { motion } from 'framer-motion';
import { Package, FolderOpen, Truck } from 'lucide-react';
import { ProductsEditor } from './ProductsEditor';
import { CategoriesEditor } from './CategoriesEditor';
import { SuppliersEditor } from './SuppliersEditor';

export const ProductsTab = () => {
  const [activeSubTab, setActiveSubTab] = React.useState<'products' | 'categories' | 'suppliers'>('products');

  const subTabs = [
    { id: 'products', label: 'Products', icon: Package },
    { id: 'categories', label: 'Categories', icon: FolderOpen },
    { id: 'suppliers', label: 'Suppliers', icon: Truck },
  ] as const;

  const renderContent = () => {
    switch (activeSubTab) {
      case 'products':
        return <ProductsEditor />;
      case 'categories':
        return <CategoriesEditor />;
      case 'suppliers':
        return <SuppliersEditor />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="space-y-6"
    >
      {/* Sub-Tab Navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="flex space-x-8">
          {subTabs.map(({ id, label, icon: Icon }) => (
            <motion.button
              key={id}
              onClick={() => setActiveSubTab(id)}
              className={`py-4 px-2 border-b-2 font-medium transition-colors flex items-center space-x-2 ${
                activeSubTab === id
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
              whileHover={{ y: -2 }}
            >
              <Icon size={20} />
              <span>{label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Content */}
      <motion.div
        key={activeSubTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
      >
        {renderContent()}
      </motion.div>
    </motion.div>
  );
};
