export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Invoice Tracker
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Manage your company's invoices, clients, and products efficiently.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
              Features
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Invoice Management</a></li>
              <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Client Directory</a></li>
              <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Product Catalog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
              Support
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Documentation</a></li>
              <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Contact Us</a></li>
              <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">FAQ</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-700 pt-8 flex items-center justify-between">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © {currentYear} Invoice Tracker. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
