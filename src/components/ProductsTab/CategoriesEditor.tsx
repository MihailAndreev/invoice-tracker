import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useAppData } from '../../data/AppDataContext';
import type { ProductCategory } from '../../data/types';
import { CategoriesTable } from './CategoriesTable';
import { CategoryForm } from './CategoryForm';
import { DeleteConfirmation } from './DeleteConfirmation';
import { toast } from 'sonner';
import { nanoid } from 'nanoid';

export const CategoriesEditor = () => {
  const { appData, addCategory, updateCategory, deleteCategory } = useAppData();
  const [editingCategory, setEditingCategory] = React.useState<ProductCategory | null>(null);
  const [deleteConfirm, setDeleteConfirm] = React.useState<ProductCategory | null>(null);
  const [showForm, setShowForm] = React.useState(false);

  const handleAddClick = () => {
    setEditingCategory(null);
    setShowForm(true);
  };

  const handleEdit = (category: ProductCategory) => {
    setEditingCategory(category);
    setShowForm(true);
  };

  const handleDelete = (category: ProductCategory) => {
    setDeleteConfirm(category);
  };

  const handleFormSubmit = (formData: ProductCategory) => {
    if (editingCategory) {
      updateCategory(formData);
      toast.success('Category updated successfully');
    } else {
      addCategory({
        ...formData,
        id: nanoid(),
      });
      toast.success('Category added successfully');
    }
    setShowForm(false);
    setEditingCategory(null);
  };

  const handleDeleteConfirm = () => {
    if (deleteConfirm) {
      deleteCategory(deleteConfirm.id);
      toast.success('Category deleted successfully');
      setDeleteConfirm(null);
    }
  };

  const categories = appData?.categories || [];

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
            Product Categories
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage product categories
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddClick}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <Plus size={20} />
          <span>Add Category</span>
        </motion.button>
      </div>

      {/* Categories Table */}
      <CategoriesTable
        categories={categories}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Category Form Modal */}
      <CategoryForm
        category={editingCategory}
        isOpen={showForm}
        onSubmit={handleFormSubmit}
        onClose={() => {
          setShowForm(false);
          setEditingCategory(null);
        }}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmation
        isOpen={deleteConfirm !== null}
        itemName={deleteConfirm?.name || ''}
        itemType="Category"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteConfirm(null)}
      />
    </motion.div>
  );
};
