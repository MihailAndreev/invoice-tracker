import { useState } from 'react';
import { Toaster } from 'sonner';
import { Layout, Invoices, Tracker, Clients, Products, MyCompany } from './components';
import { AppDataProvider } from './data';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('invoices');

  const renderContent = () => {
    switch (activeTab) {
      case 'invoices':
        return <Invoices />;
      case 'tracker':
        return <Tracker />;
      case 'clients':
        return <Clients />;
      case 'products':
        return <Products />;
      case 'my-company':
        return <MyCompany />;
      default:
        return <Invoices />;
    }
  };

  return (
    <AppDataProvider>
      <>
        <Toaster
          position="top-right"
          richColors
          theme="system"
          closeButton
        />
        <Layout activeTab={activeTab} onTabChange={setActiveTab}>
          {renderContent()}
        </Layout>
      </>
    </AppDataProvider>
  );
}

export default App;
