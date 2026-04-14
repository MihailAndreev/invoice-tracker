import { motion } from 'framer-motion';
import { Edit2, Trash2, Building2, User, Users } from 'lucide-react';
import type { ClientWithType } from '../../data/types';
import { isCompanyClient } from '../../data/utils';

interface ClientsTableProps {
  clients: ClientWithType[];
  onEdit: (client: ClientWithType) => void;
  onDelete: (client: ClientWithType) => void;
}

export const ClientsTable = ({ clients, onEdit, onDelete }: ClientsTableProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                Type
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                Name
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                ID / Tax ID
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                Address
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                Contact
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {clients.map((client, index) => {
              const isCompany = isCompanyClient(client.data);
              const data = client.data;

              return (
                <motion.tr
                  key={client.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                >
                  {/* Type Badge */}
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {isCompany ? (
                        <>
                          <Building2 size={18} className="text-blue-600 dark:text-blue-400" />
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200">
                            Company
                          </span>
                        </>
                      ) : (
                        <>
                          <User size={18} className="text-green-600 dark:text-green-400" />
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200">
                            Person
                          </span>
                        </>
                      )}
                    </div>
                  </td>

                  {/* Name */}
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                    {data.name}
                  </td>

                  {/* ID / Tax ID */}
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {isCompany && 'taxId' in data ? (
                      <>
                        <div className="font-mono text-xs">Tax: {data.taxId}</div>
                        {'manager' in data && data.manager && (
                          <div className="text-xs mt-1">Manager: {data.manager}</div>
                        )}
                      </>
                    ) : 'personalId' in data ? (
                      <div className="font-mono text-xs">{data.personalId}</div>
                    ) : null}
                  </td>

                  {/* Address */}
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400 max-w-xs">
                    <div className="truncate">{data.address}</div>
                  </td>

                  {/* Contact */}
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {data.email && (
                      <div className="text-xs mb-1 truncate">{data.email}</div>
                    )}
                    {data.phone && (
                      <div className="text-xs">{data.phone}</div>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onEdit(client)}
                      className="inline-flex items-center space-x-1 px-3 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                    >
                      <Edit2 size={16} />
                      <span className="text-xs font-medium">Edit</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onDelete(client)}
                      className="inline-flex items-center space-x-1 px-3 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                    >
                      <Trash2 size={16} />
                      <span className="text-xs font-medium">Delete</span>
                    </motion.button>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {clients.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-6 py-12 text-center"
        >
          <Users size={48} className="mx-auto mb-3 text-gray-400 dark:text-gray-600" />
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            No clients yet.
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};
