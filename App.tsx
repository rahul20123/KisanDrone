
import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import Auth from './views/Auth';
import FarmerHome from './views/Farmer/Home';
import FarmerBookings from './views/Farmer/Bookings';
import FarmerProfile from './views/Farmer/Profile';
import OperatorJobs from './views/Operator/Jobs';
import OperatorWallet from './views/Operator/Wallet';
import OperatorKYC from './views/Operator/KYC';
import AdminDashboard from './views/Admin/Dashboard';
import AdminOrders from './views/Admin/Orders';
import AdminUsers from './views/Admin/Users';

const Main: React.FC = () => {
  const { user, role, activeTab } = useApp();

  if (!user) {
    return <Auth />;
  }

  const renderFarmerView = () => {
    switch (activeTab) {
      case 'HOME': return <FarmerHome />;
      case 'BOOKINGS': return <FarmerBookings />;
      case 'PROFILE': return <FarmerProfile />;
      default: return <FarmerHome />;
    }
  };

  const renderOperatorView = () => {
    switch (activeTab) {
      case 'JOBS': return <OperatorJobs />;
      case 'WALLET': return <OperatorWallet />;
      case 'KYC': return <OperatorKYC />;
      default: return <OperatorJobs />;
    }
  };

  const renderAdminView = () => {
    switch (activeTab) {
      case 'STATS': return <AdminDashboard />;
      case 'ORDERS': return <AdminOrders />;
      case 'USERS': return <AdminUsers />;
      default: return <AdminDashboard />;
    }
  };

  return (
    <Layout>
      {role === 'FARMER' && renderFarmerView()}
      {role === 'OPERATOR' && renderOperatorView()}
      {role === 'ADMIN' && renderAdminView()}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Main />
    </AppProvider>
  );
};

export default App;
