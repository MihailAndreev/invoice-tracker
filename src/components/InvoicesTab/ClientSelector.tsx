import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Check } from 'lucide-react';
import type { ClientWithType } from '../../data/types';
import { getClientName, isCompanyClient } from '../../data/utils';

interface ClientSelectorProps {
  clients: ClientWithType[];
  selectedClient: ClientWithType | null;
  isOpen: boolean;
  onSelect: (client: ClientWithType) => void;
  onClose: () => void;
}

export const ClientSelector = ({
  clients,
  selectedClient,
  isOpen,
  onSelect,
  onClose,
}: ClientSelectorProps) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredClients = clients.filter(
    (client) =>
      getClientName(client.data).toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.data.address?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.data.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (client: ClientWithType) => {
    onSelect(client);
    onClose();
    setSearchTerm('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[80vh] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Select Client
              </h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X size={24} />
              </button>
            </div>

            {/* Search Input */}
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search clients by name, address, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Clients List */}
            <div className="overflow-y-auto flex-1">
              {filteredClients.length > 0 ? (
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredClients.map((client) => (
                    <motion.button
                      key={client.id}
                      onClick={() => handleSelect(client)}
                      className={`w-full text-left px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-between ${
                        selectedClient?.id === client.id
                          ? 'bg-blue-50 dark:bg-blue-900/20'
                          : ''
                      }`}
                    >
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 dark:text-white">
                          {getClientName(client.data)}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          <div className="text-xs inline-block px-2 py-1 rounded-full mr-2 bg-gray-100 dark:bg-gray-700">
                            {isCompanyClient(client.data) ? 'Company' : 'Person'}
                          </div>
                          {client.data.address && <div>{client.data.address}</div>}
                          {client.data.email && <div>{client.data.email}</div>}
                        </div>
                      </div>
                      {selectedClient?.id === client.id && (
                        <Check size={20} className="text-blue-600 dark:text-blue-400 ml-4 flex-shrink-0" />
                      )}
                    </motion.button>
                  ))}
                </div>
              ) : (
                <div className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                  {searchTerm
                    ? 'No clients found matching your search'
                    : 'No clients available'}
                </div>
              )}
            </div>

            {/* Footer with clear button */}
            {selectedClient && (
              <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex justify-end">
                <button
                  onClick={() => {
                    onSelect(null!);
                    onClose();
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                >
                  Clear Selection
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
