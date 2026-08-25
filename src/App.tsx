import React, { useEffect } from 'react';
import { ToastProvider } from './context/ToastContext';
import { AppProvider, useApp } from './context/AppContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppLayout } from './components/layout/AppLayout';
import { LoginPage } from './components/auth/LoginPage';
import { AccessDeniedPage } from './components/auth/AccessDeniedPage';
import { DashboardPage } from './pages/DashboardPage';
import { BranchesModule } from './pages/BranchesModule';
import { SalesModule } from './pages/SalesModule';
import { CustomersModule } from './pages/CustomersModule';
import { ServicesModule } from './pages/ServicesModule';
import { EmployeesModule } from './pages/EmployeesModule';
import { TechniciansModule } from './pages/TechniciansModule';
import { ProductsModule } from './pages/ProductsModule';
import { StockModule } from './pages/StockModule';
import { SparePartsModule } from './pages/SparePartsModule';
import { PurchasesModule } from './pages/PurchasesModule';
import { SuppliersModule } from './pages/SuppliersModule';
import { ExpensesModule } from './pages/ExpensesModule';
import { PaymentsModule } from './pages/PaymentsModule';
import { ReportsModule } from './pages/ReportsModule';
import { SettingsModule } from './pages/SettingsModule';

import { PaymentModal } from './components/modals/PaymentModal';
import { ServiceModal } from './components/modals/ServiceModal';
import { StockReorderModal } from './components/modals/StockReorderModal';
import { ExportReportModal } from './components/modals/ExportReportModal';
import { ProfileSettingsModal } from './components/modals/ProfileSettingsModal';
import { GlobalSearchModal } from './components/modals/GlobalSearchModal';
import { AddCustomerModal } from './components/customers/AddCustomerModal';
import { AddSparePartModal } from './components/services/AddSparePartModal';
import { AddEmployeeModal } from './components/employees/AddEmployeeModal';
import { AddProductModal } from './components/products/AddProductModal';
import { AddSparePartItemModal } from './components/spareParts/AddSparePartItemModal';
import { AddSupplierModal } from './components/suppliers/AddSupplierModal';
import { AddExpenseModal } from './components/expenses/AddExpenseModal';
import { RecordPaymentModal } from './components/payments/RecordPaymentModal';
import { AddUserModal } from './components/settings/AddUserModal';
import { ProfitLossStatementModal } from './components/financial/ProfitLossStatementModal';
import { AddBranchModal } from './components/branches/AddBranchModal';

const AppContent: React.FC = () => {
  const { isAuthenticated, user, isNavAllowed } = useAuth();
  const { activeNav, setActiveNav, setSelectedBranch } = useApp();

  // Keep branch scope in sync with role defaults
  useEffect(() => {
    if (user && user.branchId) {
      setSelectedBranch(user.branchId);
    }
  }, [user, setSelectedBranch]);

  // Keep active nav in sync if current route is not permitted for the active role
  useEffect(() => {
    if (user && !user.allowedNavs.includes(activeNav)) {
      setActiveNav(user.defaultNav || 'Dashboard');
    }
  }, [user, activeNav, setActiveNav]);

  // If not authenticated, render Login Page
  if (!isAuthenticated) {
    return <LoginPage />;
  }

  // Route protection check
  if (!isNavAllowed(activeNav)) {
    return (
      <AppLayout>
        <AccessDeniedPage />
      </AppLayout>
    );
  }

  const renderCurrentModule = () => {
    switch (activeNav) {
      case 'Dashboard':
        return <DashboardPage />;
      case 'Branches':
        return <BranchesModule />;
      case 'Sales & Billing':
        return <SalesModule />;
      case 'Customers':
        return <CustomersModule />;
      case 'Services':
        return <ServicesModule />;
      case 'Employees':
        return <EmployeesModule />;
      case 'Technicians':
        return <TechniciansModule />;
      case 'Products':
        return <ProductsModule />;
      case 'Stock':
        return <StockModule />;
      case 'Spare Parts':
        return <SparePartsModule />;
      case 'Purchases':
        return <PurchasesModule />;
      case 'Suppliers':
        return <SuppliersModule />;
      case 'Expenses':
        return <ExpensesModule />;
      case 'Payments':
        return <PaymentsModule />;
      case 'Reports':
        return <ReportsModule />;
      case 'Settings':
        return <SettingsModule />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <AppLayout>
      {renderCurrentModule()}

      {/* Global Interactive Modals */}
      <PaymentModal />
      <ServiceModal />
      <StockReorderModal />
      <ExportReportModal />
      <ProfileSettingsModal />
      <GlobalSearchModal />
      <AddCustomerModal />
      <AddSparePartModal />
      <AddEmployeeModal />
      <AddProductModal />
      <AddSparePartItemModal />
      <AddSupplierModal />
      <AddExpenseModal />
      <RecordPaymentModal />
      <AddUserModal />
      <ProfitLossStatementModal />
      <AddBranchModal />
    </AppLayout>
  );
};

export function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
