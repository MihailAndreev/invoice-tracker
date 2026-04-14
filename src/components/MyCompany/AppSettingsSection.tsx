import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppData, type AppSettings } from '../../data';
import { CurrenciesEditor } from './CurrenciesEditor';
import { PaymentMethodsEditor } from './PaymentMethodsEditor';

interface AppSettingsSectionProps {
  appSettings: AppSettings;
}

export const AppSettingsSection = ({ appSettings }: AppSettingsSectionProps) => {
  const { appData, updateAppSettings } = useAppData();
  const [vatValue, setVatValue] = useState(appSettings.defaultVATPercentage);

  const handleVATChange = (newValue: number) => {
    setVatValue(newValue);
    // Update settings
    updateAppSettings({ ...appSettings, defaultVATPercentage: newValue });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          App Settings
        </h2>

        {/* VAT Percentage Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-8"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Default VAT Percentage
          </h3>

          <div className="max-w-xs">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              VAT Rate (%)
            </label>
            <div className="relative">
              <input
                type="number"
                value={vatValue}
                onChange={(e) => handleVATChange(Number(e.target.value))}
                min="0"
                max="100"
                step="0.1"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 text-lg">
                %
              </span>
            </div>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              This value will be used as the default VAT percentage for new invoices.
            </p>
          </div>
        </motion.div>

        {/* Currencies Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-8"
        >
          <CurrenciesEditor
            currencies={appSettings.currencies}
            appSettings={appSettings}
          />
        </motion.div>

        {/* Payment Methods Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow p-6"
        >
          <PaymentMethodsEditor
            paymentMethods={appData?.paymentMethods || []}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};
