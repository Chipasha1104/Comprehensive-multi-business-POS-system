import React, { useState, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import SuperAdminDashboard from './components/SuperAdminDashboard';
import BusinessOwnerDashboard from './components/BusinessOwnerDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import CashierDashboard from './components/CashierDashboard';
import InventoryDashboard from './components/InventoryDashboard';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { BusinessProvider } from './contexts/BusinessContext';
import { InventoryProvider } from './contexts/InventoryContext';
import { SalesProvider } from './contexts/SalesContext';

function AppContent() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <LoginPage />;
  }

  const renderDashboard = () => {
    switch (user.role) {
      case 'superadmin':
        return <SuperAdminDashboard />;
      case 'business_owner':
        return <BusinessOwnerDashboard />;
      case 'manager':
        return <ManagerDashboard />;
      case 'inventory_staff':
        return <InventoryDashboard />;
      case 'cashier':
        return <CashierDashboard />;
      default:
        return <div className="p-8">Invalid role</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderDashboard()}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BusinessProvider>
        <InventoryProvider>
          <SalesProvider>
            <AppContent />
          </SalesProvider>
        </InventoryProvider>
      </BusinessProvider>
    </AuthProvider>
  );
}

export default App;