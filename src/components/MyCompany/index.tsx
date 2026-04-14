import { motion } from 'framer-motion';
import { useAppData } from '../../data';
import { CompanyProfileSection } from './CompanyProfileSection';
import { AppSettingsSection } from './AppSettingsSection';

export const MyCompany = () => {
  const { appData, isLoading } = useAppData();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <p className="text-gray-600 dark:text-gray-400">Loading...</p>
      </motion.div>
    );
  }

  if (!appData) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6"
      >
        <p className="text-red-800 dark:text-red-200">
          Error loading app data. Please refresh the page.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-12"
    >
      <CompanyProfileSection company={appData.companyProfile} />
      <AppSettingsSection appSettings={appData.appSettings} />
    </motion.div>
  );
};
