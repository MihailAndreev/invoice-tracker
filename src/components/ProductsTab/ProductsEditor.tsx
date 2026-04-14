import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useAppData } from '../../data/AppDataContext';
import type { Product } from '../../data/types';
import { ProductsTable } from './ProductsTable';
import { ProductForm } from './ProductForm';
import { DeleteConfirmation } from './DeleteConfirmation';
import { toast } from 'sonner';
import { nanoid } from 'nanoid';

export const ProductsEditor = () => {
  const { appData, addProduct, updateProduct, deleteProduct } = useAppData();
  const [editingProduct, setEditingProduct] = React.useState<Product | null>(null);
  const [deleteConfirm, setDeleteConfirm] = React.useState<Product | null>(null);
  const [showForm, setShowForm] = React.useState(false);

  const handleAddClick = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDelete = (product: Product) => {
    setDeleteConfirm(product);
  };

  const handleFormSubmit = (formData: Product) => {
    if (editingProduct) {
      updateProduct(formData);
      toast.success('Product updated successfully');
    } else {
      addProduct({
        ...formData,
        id: nanoid(),
      });
      toast.success('Product added successfully');
    }
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleDeleteConfirm = () => {
    if (deleteConfirm) {
      deleteProduct(deleteConfirm.id);
      toast.success('Product deleted successfully');
      setDeleteConfirm(null);
    }
  };

  const products = appData?.products || [];
  const categories = appData?.categories || [];
  const suppliers = appData?.suppliers || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Products
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your products
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddClick}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <Plus size={20} />
          <span>Add Product</span>
        </motion.button>
      </div>

      {/* Products Table */}
      <ProductsTable
        products={products}
        categories={categories}
        suppliers={suppliers}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Product Form Modal */}
      <ProductForm
        product={editingProduct}
        isOpen={showForm}
        categories={categories}
        suppliers={suppliers}
        onSubmit={handleFormSubmit}
        onClose={() => {
          setShowForm(false);
          setEditingProduct(null);
        }}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmation
        isOpen={deleteConfirm !== null}
        itemName={deleteConfirm?.name || ''}
        itemType="Product"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteConfirm(null)}
      />
    </motion.div>
  );
};
