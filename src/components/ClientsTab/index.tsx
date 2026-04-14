import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useAppData } from '../../data/AppDataContext';
import type { ClientWithType, Company, Person } from '../../data/types';
import { ClientsTable } from './ClientsTable';
import { ClientTypeSelector } from './ClientTypeSelector';
import { ClientForm } from './ClientForm';
import { DeleteConfirmation } from './DeleteConfirmation';
import { toast } from 'sonner';
import { nanoid } from 'nanoid';

export const ClientsTab = () => {
  const { appData, addClient, updateClient, deleteClient } = useAppData();
  const [showTypeSelector, setShowTypeSelector] = React.useState(false);
  const [selectedType, setSelectedType] = React.useState<'company' | 'person' | null>(null);
  const [editingClient, setEditingClient] = React.useState<ClientWithType | null>(null);
  const [deleteConfirm, setDeleteConfirm] = React.useState<ClientWithType | null>(null);

  const handleAddClick = () => {
    setShowTypeSelector(true);
  };

  const handleTypeSelected = (type: 'company' | 'person') => {
    setSelectedType(type);
    setShowTypeSelector(false);
  };

  const handleEditClient = (client: ClientWithType) => {
    setEditingClient(client);
  };

  const handleDeleteClient = (client: ClientWithType) => {
    setDeleteConfirm(client);
  };

  const handleFormSubmit = (data: Company | Person) => {
    if (editingClient) {
      // Update existing client
      updateClient({
        id: editingClient.id,
        type: editingClient.type,
        data,
      });
      toast.success(`${editingClient.type === 'company' ? 'Company' : 'Person'} updated successfully`);
    } else if (selectedType) {
      // Add new client
      addClient({
        id: nanoid(),
        type: selectedType,
        data,
      });
      toast.success(`${selectedType === 'company' ? 'Company' : 'Person'} added successfully`);
    }
    setSelectedType(null);
    setEditingClient(null);
  };

  const handleDeleteConfirm = () => {
    if (deleteConfirm) {
      deleteClient(deleteConfirm.id);
      toast.success(`${deleteConfirm.type === 'company' ? 'Company' : 'Person'} deleted successfully`);
      setDeleteConfirm(null);
    }
  };

  const clients = appData?.clients || [];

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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Clients</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your company and personal clients
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddClick}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <Plus size={20} />
          <span>Add Client</span>
        </motion.button>
      </div>

      {/* Clients Table */}
      <ClientsTable
        clients={clients}
        onEdit={handleEditClient}
        onDelete={handleDeleteClient}
      />

      {/* Type Selector Modal */}
      <ClientTypeSelector
        isOpen={showTypeSelector}
        onSelectCompany={() => handleTypeSelected('company')}
        onSelectPerson={() => handleTypeSelected('person')}
        onClose={() => {
          setShowTypeSelector(false);
          setSelectedType(null);
        }}
      />

      {/* Client Form Modal */}
      <ClientForm
        type={selectedType || (editingClient?.type as 'company' | 'person') || 'company'}
        initialData={editingClient ? editingClient.data : null}
        isOpen={selectedType !== null || editingClient !== null}
        onSubmit={handleFormSubmit}
        onClose={() => {
          setSelectedType(null);
          setEditingClient(null);
        }}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmation
        isOpen={deleteConfirm !== null}
        itemName={deleteConfirm ? deleteConfirm.data.name : ''}
        itemType={deleteConfirm?.type === 'company' ? 'Company' : 'Person'}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteConfirm(null)}
      />
    </motion.div>
  );
};
