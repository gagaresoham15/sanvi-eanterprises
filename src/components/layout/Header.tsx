import React from 'react';
import {
  Menu,
  Bell,
  Search,
  ChevronDown,
  Building2,
  User,
  Shield,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Dropdown } from '../ui/Dropdown';
import { NotificationsPopover } from './NotificationsPopover';
import { RoleBadgeSwitcher } from '../auth/RoleBadgeSwitcher';
import type { BranchId } from '../../types';

export const Header: React.FC = () => {
  const { user, isBranchAllowed, logout } = useAuth();
  const {
    activeNav,
    setActiveNav,
    salesSubView,
    setSalesSubView,
    customersSubView,
    setCustomersSubView,
    servicesSubView,
    setServicesSubView,
    employeesSubView,
    setEmployeesSubView,
    techniciansSubView,
    setTechniciansSubView,
    setProductsSubView,
    stockSubView,
    setStockSubView,
    sparePartsSubView,
    setSparePartsSubView,
    purchasesSubView,
    setPurchasesSubView,
    suppliersSubView,
    setSuppliersSubView,
    paymentsSubView,
    setPaymentsSubView,
    reportsSubView,
    setReportsSubView,
    settingsSubView,
    setSettingsSubView,
    activeReportId,
    reportConfigs,
    selectedInvoice,
    selectedCustomer,
    selectedServiceJob,
    selectedEmployee,
    selectedTechnician,
    selectedSupplier,
    setIsMobileDrawerOpen,
    selectedBranch,
    setSelectedBranch,
    unreadNotificationsCount,
    isNotificationsOpen,
    setIsNotificationsOpen,
    userProfile,
    setIsProfileModalOpen,
    setIsSearchModalOpen,
    branches,
  } = useApp();

  const allowedBranchesList = branches.filter((b) => isBranchAllowed(b.id as BranchId));
  const currentBranch = branches.find((b) => b.id === selectedBranch) || allowedBranchesList[0] || branches[0];

  const branchDropdownItems = allowedBranchesList.map((b) => ({
    key: b.id,
    label: (
      <div className="flex flex-col">
        <span className="font-semibold text-slate-800">{b.name}</span>
        <span className="text-[10px] text-slate-400">{b.location}</span>
      </div>
    ),
    icon: <Building2 className="w-4 h-4 text-brand-600" />,
    onClick: () => setSelectedBranch(b.id as BranchId),
  }));

  // Dynamic Page Title & Breadcrumb calculation
  let pageTitle: string = activeNav;
  let breadcrumbLevel2: string = activeNav;
  let breadcrumbLevel3: string | null = null;

  if (activeNav === 'Dashboard') {
    pageTitle = 'Dashboard';
    breadcrumbLevel2 = 'Dashboard';
  } else if (activeNav === 'Branches') {
    pageTitle = 'Branches';
    breadcrumbLevel3 = 'Branch Network';
  } else if (activeNav === 'Sales & Billing') {
    if (salesSubView === 'list') {
      pageTitle = 'Sales';
      breadcrumbLevel3 = 'Sales List';
    } else if (salesSubView === 'create') {
      pageTitle = 'New Sale';
      breadcrumbLevel3 = 'Create New Sale';
    } else if (salesSubView === 'invoice') {
      pageTitle = `${selectedInvoice?.invoiceNumber || 'Invoice'}`;
      breadcrumbLevel3 = `Invoice ${selectedInvoice?.invoiceNumber || 'INV10045'}`;
    }
  } else if (activeNav === 'Customers') {
    if (customersSubView === 'list') {
      pageTitle = 'Customers';
      breadcrumbLevel3 = 'Customers List';
    } else if (customersSubView === 'details') {
      pageTitle = `${selectedCustomer?.name || 'Customer'}`;
      breadcrumbLevel3 = `Customer Details`;
    }
  } else if (activeNav === 'Services') {
    if (servicesSubView === 'dashboard') {
      pageTitle = 'Services';
      breadcrumbLevel3 = 'Dashboard';
    } else if (servicesSubView === 'new-request') {
      pageTitle = 'New Request';
      breadcrumbLevel3 = 'New Request';
    } else if (servicesSubView === 'details') {
      pageTitle = `${selectedServiceJob?.id || 'Service'}`;
      breadcrumbLevel3 = `Service Details`;
    }
  } else if (activeNav === 'Employees') {
    if (employeesSubView === 'list') {
      pageTitle = 'Employees';
      breadcrumbLevel3 = 'Staff List';
    } else if (employeesSubView === 'details') {
      pageTitle = `${selectedEmployee?.name || 'Employee'}`;
      breadcrumbLevel3 = `Employee Details`;
    }
  } else if (activeNav === 'Technicians') {
    if (techniciansSubView === 'list') {
      pageTitle = 'Technicians';
      breadcrumbLevel3 = 'Technicians List';
    } else if (techniciansSubView === 'details') {
      pageTitle = `${selectedTechnician?.name || 'Technician'}`;
      breadcrumbLevel3 = `Technician Details`;
    }
  } else if (activeNav === 'Products') {
    pageTitle = 'Products';
    breadcrumbLevel3 = 'Product List';
  } else if (activeNav === 'Stock') {
    if (stockSubView === 'overview') {
      pageTitle = 'Stock';
      breadcrumbLevel3 = 'Overview';
    } else if (stockSubView === 'movement') {
      pageTitle = 'Movement';
      breadcrumbLevel3 = 'Stock Movement';
    } else if (stockSubView === 'transfer') {
      pageTitle = 'Transfer';
      breadcrumbLevel3 = 'Stock Transfer';
    }
  } else if (activeNav === 'Spare Parts') {
    if (sparePartsSubView === 'list') {
      pageTitle = 'Spare Parts';
      breadcrumbLevel3 = 'Parts List';
    } else if (sparePartsSubView === 'usage') {
      pageTitle = 'Usage Log';
      breadcrumbLevel3 = 'Usage History';
    }
  } else if (activeNav === 'Purchases') {
    if (purchasesSubView === 'list') {
      pageTitle = 'Purchases';
      breadcrumbLevel3 = 'Purchase List';
    } else if (purchasesSubView === 'create') {
      pageTitle = 'New Purchase';
      breadcrumbLevel3 = 'Create Purchase';
    }
  } else if (activeNav === 'Suppliers') {
    if (suppliersSubView === 'list') {
      pageTitle = 'Suppliers';
      breadcrumbLevel3 = 'Suppliers List';
    } else if (suppliersSubView === 'details') {
      pageTitle = `${selectedSupplier?.name || 'Supplier'}`;
      breadcrumbLevel3 = `Supplier Details`;
    }
  } else if (activeNav === 'Expenses') {
    pageTitle = 'Expenses';
    breadcrumbLevel3 = 'Expense List';
  } else if (activeNav === 'Payments') {
    if (paymentsSubView === 'customer') {
      pageTitle = 'Customer Payments';
      breadcrumbLevel3 = 'Customer Receipts';
    } else if (paymentsSubView === 'supplier') {
      pageTitle = 'Supplier Payments';
      breadcrumbLevel3 = 'Supplier Payouts';
    } else {
      pageTitle = 'Service Payments';
      breadcrumbLevel3 = 'Service Charges';
    }
  } else if (activeNav === 'Reports') {
    if (reportsSubView === 'financial-dashboard') {
      pageTitle = 'Financials';
      breadcrumbLevel3 = 'Financials';
    } else if (reportsSubView === 'detail') {
      const activeRep = reportConfigs.find((r) => r.id === activeReportId);
      pageTitle = activeRep?.title || 'Report';
      breadcrumbLevel3 = activeRep?.title || 'Report';
    } else {
      pageTitle = 'Reports';
      breadcrumbLevel3 = 'Report Categories';
    }
  } else if (activeNav === 'Settings') {
    if (settingsSubView === 'business') {
      pageTitle = 'Business Profile';
      breadcrumbLevel3 = 'Business Identity';
    } else if (settingsSubView === 'branches') {
      pageTitle = 'Branches Setup';
      breadcrumbLevel3 = 'Branch Setup';
    } else if (settingsSubView === 'users') {
      pageTitle = 'User Management';
      breadcrumbLevel3 = 'Users';
    } else if (settingsSubView === 'roles') {
      pageTitle = 'Roles Matrix';
      breadcrumbLevel3 = 'Roles & Permissions';
    } else if (settingsSubView === 'activity') {
      pageTitle = 'Audit Log';
      breadcrumbLevel3 = 'Activity Log';
    } else {
      pageTitle = 'Settings';
      breadcrumbLevel3 = 'System Preferences';
    }
  }

  return (
    <header className="sticky top-0 z-20 h-16 bg-white border-b border-slate-200/80 px-2.5 sm:px-6 flex items-center justify-between gap-2.5 sm:gap-4 shadow-xs print:hidden">
      {/* Left: Hamburger & Page Title + Breadcrumbs */}
      <div className="flex items-center gap-2 sm:gap-3.5 min-w-0 flex-shrink-0">
        <button
          type="button"
          onClick={() => setIsMobileDrawerOpen(true)}
          className="md:hidden p-1.5 -ml-1 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors focus:outline-none flex-shrink-0"
          aria-label="Open mobile menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <h1 className="text-xs sm:text-base md:text-lg font-bold text-slate-900 tracking-tight whitespace-nowrap leading-none">
            {pageTitle}
          </h1>
          <nav className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 mt-0.5" aria-label="Breadcrumb">
            <button
              type="button"
              onClick={() => setActiveNav('Dashboard')}
              className="hover:text-brand-600 transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3 h-3 text-slate-300 flex-shrink-0" />
            <button
              type="button"
              onClick={() => {
                if (activeNav === 'Sales & Billing') {
                  setSalesSubView('list');
                } else if (activeNav === 'Customers') {
                  setCustomersSubView('list');
                } else if (activeNav === 'Services') {
                  setServicesSubView('dashboard');
                } else if (activeNav === 'Employees') {
                  setEmployeesSubView('list');
                } else if (activeNav === 'Technicians') {
                  setTechniciansSubView('list');
                } else if (activeNav === 'Products') {
                  setProductsSubView('list');
                } else if (activeNav === 'Stock') {
                  setStockSubView('overview');
                } else if (activeNav === 'Spare Parts') {
                  setSparePartsSubView('list');
                } else if (activeNav === 'Purchases') {
                  setPurchasesSubView('list');
                } else if (activeNav === 'Suppliers') {
                  setSuppliersSubView('list');
                } else if (activeNav === 'Payments') {
                  setPaymentsSubView('customer');
                } else if (activeNav === 'Reports') {
                  setReportsSubView('hub');
                } else if (activeNav === 'Settings') {
                  setSettingsSubView('business');
                }
              }}
              className={`transition-colors truncate ${
                breadcrumbLevel3 ? 'hover:text-brand-600 text-slate-400' : 'text-slate-700 font-medium'
              }`}
            >
              {breadcrumbLevel2}
            </button>
            {breadcrumbLevel3 && (
              <>
                <ChevronRight className="w-3 h-3 text-slate-300 flex-shrink-0" />
                <span className="text-slate-700 font-medium truncate">
                  {breadcrumbLevel3}
                </span>
              </>
            )}
          </nav>
        </div>
      </div>

      {/* Right: Search, Branch Selector, Notifications, Role Badge, User Avatar */}
      <div className="flex items-center gap-1 sm:gap-2.5 flex-shrink-0">
        {/* Global Search Bar (Desktop) */}
        <div
          onClick={() => setIsSearchModalOpen(true)}
          className="hidden md:flex items-center gap-2 bg-slate-100/80 hover:bg-slate-100 text-slate-400 hover:text-slate-600 px-3 py-1.5 rounded-lg border border-slate-200/80 w-48 lg:w-64 cursor-pointer transition-all text-xs flex-shrink-0"
        >
          <Search className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">Search anything...</span>
          <kbd className="ml-auto hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium bg-white text-slate-500 rounded border border-slate-200 shadow-2xs">
            ⌘K
          </kbd>
        </div>

        {/* Mobile Search Icon Button */}
        <button
          type="button"
          onClick={() => setIsSearchModalOpen(true)}
          className="md:hidden p-1.5 sm:p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors flex-shrink-0"
          title="Search"
          aria-label="Search"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Branch Selector Dropdown */}
        {allowedBranchesList.length > 1 ? (
          <Dropdown
            trigger={
              <div className="flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition-colors flex-shrink-0">
                <Building2 className="w-3.5 h-3.5 text-brand-600 hidden sm:inline-block flex-shrink-0" />
                <span className="max-w-[55px] sm:max-w-[120px] truncate">{currentBranch.name}</span>
                <ChevronDown className="w-3 h-3 text-slate-400 flex-shrink-0" />
              </div>
            }
            items={branchDropdownItems}
            align="right"
            menuWidth="w-64"
          />
        ) : (
          <div className="flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 flex-shrink-0">
            <Building2 className="w-3.5 h-3.5 text-brand-600 hidden sm:inline-block flex-shrink-0" />
            <span className="max-w-[55px] sm:max-w-[120px] truncate">{currentBranch.name}</span>
          </div>
        )}

        {/* Notifications Icon with Badge */}
        <div className="relative flex-shrink-0">
          <button
            type="button"
            onClick={() => setIsNotificationsOpen((prev) => !prev)}
            className="relative p-1.5 sm:p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors flex-shrink-0"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white animate-pulse" />
            )}
          </button>

          {/* Notifications Popover */}
          {isNotificationsOpen && <NotificationsPopover />}
        </div>

        {/* Quick Role Switcher Badge */}
        <RoleBadgeSwitcher />

        {/* User Profile Dropdown */}
        <Dropdown
          trigger={
            <div className="flex items-center gap-1.5 sm:gap-2.5 pl-1 sm:pl-2 py-1 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer flex-shrink-0">
              <img
                src={user?.avatarUrl || userProfile.avatarUrl}
                alt={user?.name || userProfile.name}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border border-slate-200 shadow-2xs flex-shrink-0"
              />
              <div className="hidden lg:block text-left">
                <p className="text-xs font-bold text-slate-800 leading-tight truncate">
                  {user?.name || userProfile.name}
                </p>
                <p className="text-[10px] text-slate-400 font-medium leading-tight truncate">
                  {user?.role || userProfile.role}
                </p>
              </div>
              <ChevronDown className="w-3 h-3 text-slate-400 hidden lg:block" />
            </div>
          }
          items={[
            {
              key: 'profile',
              label: 'Profile & Settings',
              icon: <User className="w-4 h-4" />,
              onClick: () => setIsProfileModalOpen(true),
            },
            {
              key: 'role',
              label: `Role: ${user?.role || userProfile.role}`,
              icon: <Shield className="w-4 h-4" />,
              disabled: true,
            },
            {
              key: 'divider',
              label: '',
              divider: true,
            },
            {
              key: 'logout',
              label: 'Logout',
              icon: <LogOut className="w-4 h-4" />,
              danger: true,
              onClick: logout,
            },
          ]}
          align="right"
          menuWidth="w-52"
        />
      </div>
    </header>
  );
};
