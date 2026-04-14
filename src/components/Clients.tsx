import { motion } from 'framer-motion';
import { Plus, Search } from 'lucide-react';
import { useState } from 'react';

export const Clients = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Clients</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
        >
          <Plus size={20} />
          <span>Add Client</span>
        </motion.button>
      </motion.div>

      <motion.div variants={itemVariants} className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search clients..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-900 rounded-lg p-12 text-center border-2 border-dashed border-gray-300 dark:border-gray-600"
      >
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-green-200 dark:bg-green-900 rounded-full flex items-center justify-center">
            <Plus className="text-green-600 dark:text-green-400" size={32} />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          No Clients Yet
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Add your first client to start managing business relationships.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors duration-200"
        >
          <Plus size={20} />
          <span>Add First Client</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};
