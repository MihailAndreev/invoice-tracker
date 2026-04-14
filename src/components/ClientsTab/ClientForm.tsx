import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { Company, Person } from '../../data/types';

interface ClientFormProps {
  type: 'company' | 'person';
  initialData?: Company | Person | null;
  isOpen: boolean;
  onSubmit: (data: Company | Person) => void;
  onClose: () => void;
}

interface FormState {
  name: string;
  taxId?: string;
  manager?: string;
  iban?: string;
  personalId?: string;
  address: string;
  email: string;
  phone: string;
}

export const ClientForm = ({
  type,
  initialData,
  isOpen,
  onSubmit,
  onClose,
}: ClientFormProps) => {
  const getInitialState = (): FormState => {
    if (!initialData) {
      return {
        name: '',
        address: '',
        email: '',
        phone: '',
      };
    }

    if ('taxId' in initialData) {
      // Company
      return {
        name: initialData.name,
        taxId: initialData.taxId,
        manager: initialData.manager,
        iban: initialData.iban,
        address: initialData.address,
        email: initialData.email || '',
        phone: initialData.phone || '',
      };
    } else {
      // Person
      return {
        name: initialData.name,
        personalId: initialData.personalId,
        address: initialData.address,
        email: initialData.email || '',
        phone: initialData.phone || '',
      };
    }
  };

  const [formData, setFormData] = React.useState<FormState>(getInitialState());
  const [errors, setErrors] = React.useState<Record<string, string>>({});;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = `${type === 'company' ? 'Company name' : 'Name'} is required`;
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (type === 'company') {
      if (!formData.taxId?.trim()) newErrors.taxId = 'Tax ID is required';
      if (!formData.manager?.trim()) newErrors.manager = 'Manager name is required';
      if (!formData.iban?.trim()) newErrors.iban = 'IBAN is required';
    } else {
      if (!formData.personalId?.trim()) newErrors.personalId = 'Personal ID is required';
    }

    if (Object.keys(newErrors).length === 0) {
      if (type === 'company') {
        const company: Company = {
          id: initialData?.id || `client_${Date.now()}`,
          name: formData.name,
          taxId: formData.taxId!,
          manager: formData.manager!,
          iban: formData.iban!,
          address: formData.address,
          email: formData.email || undefined,
          phone: formData.phone || undefined,
        };
        onSubmit(company);
      } else {
        const person: Person = {
          id: initialData?.id || `client_${Date.now()}`,
          name: formData.name,
          personalId: formData.personalId!,
          address: formData.address,
          email: formData.email || undefined,
          phone: formData.phone || undefined,
        };
        onSubmit(person);
      }
    }

    setErrors(newErrors);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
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
          className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full mx-4 p-8 max-h-[90vh] overflow-y-auto"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {initialData ? 'Edit' : 'Add'} {type === 'company' ? 'Company' : 'Person'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                {type === 'company' ? 'Company Name' : 'Full Name'} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder={type === 'company' ? 'e.g., TechSolutions GmbH' : 'e.g., John Doe'}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Company-specific fields */}
            {type === 'company' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                    Tax ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="taxId"
                    value={formData.taxId || ''}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.taxId ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="e.g., DE123456789"
                  />
                  {errors.taxId && <p className="text-red-500 text-sm mt-1">{errors.taxId}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                    Manager Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="manager"
                    value={formData.manager || ''}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.manager ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="e.g., Jane Smith"
                  />
                  {errors.manager && <p className="text-red-500 text-sm mt-1">{errors.manager}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                    IBAN <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="iban"
                    value={formData.iban || ''}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.iban ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="e.g., DE89370400440532013000"
                  />
                  {errors.iban && <p className="text-red-500 text-sm mt-1">{errors.iban}</p>}
                </div>
              </>
            )}

            {/* Person-specific fields */}
            {type === 'person' && (
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                  Personal ID <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="personalId"
                  value={formData.personalId || ''}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.personalId ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., 123456789"
                />
                {errors.personalId && <p className="text-red-500 text-sm mt-1">{errors.personalId}</p>}
              </div>
            )}

            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                Address <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.address ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="e.g., 123 Main Street, Berlin"
              />
              {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., contact@company.com"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., +49 123 456789"
              />
            </div>

            {/* Form actions */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                {initialData ? 'Update' : 'Add'} {type === 'company' ? 'Company' : 'Person'}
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
      </motion.div>
    </AnimatePresence>
  );
};
