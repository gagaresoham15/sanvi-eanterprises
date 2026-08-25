import React from 'react';
import {
  LayoutDashboard,
  GitBranch,
  ReceiptText,
  Users,
  Wrench,
  UserCheck,
  HardHat,
  Cpu,
  Package,
  Wrench as ToolIcon,
  ShoppingCart,
  Truck,
  TrendingDown,
  CreditCard,
  FileBarChart2,
  Settings as SettingsIcon,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import type {
  NavigationItem,
  SalesSubView,
  ServicesSubView,
  ProductsSubView,
  StockSubView,
  SparePartsSubView,
  PurchasesSubView,
  PaymentsSubView,
  ReportsSubView,
  SettingsSubView
} from '../../types';
import { cn } from '../../utils/cn';

interface NavItemConfig {
  name: NavigationItem;
  icon: React.ElementType;
  subItems?: { label: string; view: string }[];
}

const getNavItemsForUser = (user: any): NavItemConfig[] => {
  const isTechnician = user?.role === 'Technician';
  const isSalesExec = user?.role === 'Sales Executive';
  const isAccountant = user?.role === 'Accountant';
  const isBranchManager = user?.role === 'Branch Manager';

  return [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Branches', icon: GitBranch },
    {
      name: 'Sales & Billing',
      icon: ReceiptText,
      subItems: isAccountant
        ? [
            { label: 'Sales List', view: 'list' },
            { label: 'Invoices', view: 'invoice' },
          ]
        : [
            { label: 'Sales List', view: 'list' },
            { label: 'Create Sale', view: 'create' },
            { label: 'Invoices', view: 'invoice' },
          ],
    },
    { name: 'Customers', icon: Users },
    {
      name: 'Services',
      icon: Wrench,
      subItems: isTechnician
        ? [
            { label: 'My Services', view: 'dashboard' },
            { label: 'Assigned Services', view: 'dashboard' },
          ]
        : [
            { label: 'Services Dashboard', view: 'dashboard' },
            { label: 'New Service Request', view: 'new-request' },
          ],
    },
    { name: 'Employees', icon: UserCheck },
    { name: 'Technicians', icon: HardHat },
    {
      name: 'Products',
      icon: Cpu,
      subItems: [
        { label: 'Product List', view: 'list' },
        { label: 'Add Product', view: 'add' },
      ],
    },
    {
      name: 'Stock',
      icon: Package,
      subItems: [
        { label: 'Stock Overview', view: 'overview' },
        { label: 'Stock Movement', view: 'movement' },
        { label: 'Stock Transfer', view: 'transfer' },
      ],
    },
    {
      name: 'Spare Parts',
      icon: ToolIcon,
      subItems: isTechnician
        ? [
            { label: 'Spare Parts Used', view: 'usage' },
          ]
        : [
            { label: 'Spare Parts List', view: 'list' },
            { label: 'Usage History', view: 'usage' },
          ],
    },
    {
      name: 'Purchases',
      icon: ShoppingCart,
      subItems: [
        { label: 'Purchase List', view: 'list' },
        { label: 'Create Purchase', view: 'create' },
      ],
    },
    { name: 'Suppliers', icon: Truck },
    {
      name: 'Expenses',
      icon: TrendingDown,
      subItems: [
        { label: 'Expense List', view: 'list' },
        { label: 'Add Expense', view: 'add' },
      ],
    },
    {
      name: 'Payments',
      icon: CreditCard,
      subItems: isSalesExec
        ? [
            { label: 'Customer Payments', view: 'customer' },
          ]
        : [
            { label: 'Customer Payments', view: 'customer' },
            { label: 'Supplier Payments', view: 'supplier' },
            { label: 'Service Payments', view: 'service' },
          ],
    },
    {
      name: 'Reports',
      icon: FileBarChart2,
      subItems: isBranchManager
        ? [
            { label: 'Branch Reports Hub', view: 'hub' },
            { label: 'Branch Financials', view: 'financial-dashboard' },
          ]
        : [
            { label: 'Reports Hub', view: 'hub' },
            { label: 'Financial & Profit/Loss', view: 'financial-dashboard' },
          ],
    },
    {
      name: 'Settings',
      icon: SettingsIcon,
      subItems: [
        { label: 'Business Profile', view: 'business' },
        { label: 'Branch Setup', view: 'branches' },
        { label: 'Users & Roles', view: 'users' },
        { label: 'Role Permissions', view: 'roles' },
        { label: 'System Preferences', view: 'system' },
      ],
    },
  ];
};

export const Sidebar: React.FC = () => {
  const { user, logout, isNavAllowed } = useAuth();
  const {
    activeNav,
    setActiveNav,
    salesSubView,
    setSalesSubView,
    servicesSubView,
    setServicesSubView,
    productsSubView,
    setProductsSubView,
    stockSubView,
    setStockSubView,
    sparePartsSubView,
    setSparePartsSubView,
    purchasesSubView,
    setPurchasesSubView,
    paymentsSubView,
    setPaymentsSubView,
    reportsSubView,
    setReportsSubView,
    settingsSubView,
    setSettingsSubView,
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    userProfile,
    setIsProfileModalOpen,
    setIsAddProductModalOpen,
    setIsAddExpenseModalOpen,
  } = useApp();

  const navItems = getNavItemsForUser(user);
  const visibleNavItems = navItems.filter((item) => isNavAllowed(item.name));

  const handleSubItemClick = (item: NavItemConfig, sub: { label: string; view: string }) => {
    if (item.name === 'Sales & Billing') {
      setSalesSubView(sub.view as SalesSubView);
    } else if (item.name === 'Services') {
      setServicesSubView(sub.view as ServicesSubView);
    } else if (item.name === 'Products') {
      if (sub.view === 'add') {
        setIsAddProductModalOpen(true);
      } else {
        setProductsSubView(sub.view as ProductsSubView);
      }
    } else if (item.name === 'Stock') {
      setStockSubView(sub.view as StockSubView);
    } else if (item.name === 'Spare Parts') {
      setSparePartsSubView(sub.view as SparePartsSubView);
    } else if (item.name === 'Purchases') {
      setPurchasesSubView(sub.view as PurchasesSubView);
    } else if (item.name === 'Expenses') {
      if (sub.view === 'add') {
        setIsAddExpenseModalOpen(true);
      }
    } else if (item.name === 'Payments') {
      setPaymentsSubView(sub.view as PaymentsSubView);
    } else if (item.name === 'Reports') {
      setReportsSubView(sub.view as ReportsSubView);
    } else if (item.name === 'Settings') {
      setSettingsSubView(sub.view as SettingsSubView);
    }
  };

  const isSubActiveCheck = (item: NavItemConfig, sub: { label: string; view: string }) => {
    if (item.name === 'Sales & Billing') return salesSubView === sub.view;
    if (item.name === 'Services') return servicesSubView === sub.view;
    if (item.name === 'Products') return productsSubView === sub.view;
    if (item.name === 'Stock') return stockSubView === sub.view;
    if (item.name === 'Spare Parts') return sparePartsSubView === sub.view;
    if (item.name === 'Purchases') return purchasesSubView === sub.view;
    if (item.name === 'Payments') return paymentsSubView === sub.view;
    if (item.name === 'Reports') return reportsSubView === sub.view;
    if (item.name === 'Settings') return settingsSubView === sub.view;
    return false;
  };

  return (
    <aside
      className={cn(
        'hidden md:flex flex-col bg-navy-900 text-slate-300 border-r border-navy-850 h-screen sticky top-0 z-30 transition-all duration-300 select-none shadow-xl flex-shrink-0',
        isSidebarCollapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between px-4 py-4.5 border-b border-navy-850 h-16 flex-shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md flex-shrink-0">
            <Zap className="w-5 h-5 fill-white text-white" />
          </div>
          {!isSidebarCollapsed && (
            <div className="min-w-0 transition-opacity duration-200">
              <h1 className="text-base font-bold text-white tracking-wide truncate">
                ElectroHub
              </h1>
              <p className="text-[10px] text-slate-400 font-medium truncate tracking-tight">
                Electronics Shop & Service
              </p>
            </div>
          )}
        </div>

        {/* Collapse Toggle Button */}
        <button
          type="button"
          onClick={() => setIsSidebarCollapsed((prev) => !prev)}
          className={cn(
            'text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-navy-800 transition-colors',
            isSidebarCollapsed && 'mx-auto'
          )}
          title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isSidebarCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Navigation Links (Scrollable) */}
      <div className="flex-1 overflow-y-auto py-3 px-3 space-y-1 sidebar-scrollbar">
        {visibleNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.name;

          return (
            <div key={item.name} className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  setActiveNav(item.name);
                }}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 group relative',
                  isActive
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30 font-semibold'
                    : 'text-slate-300 hover:bg-navy-800/80 hover:text-white',
                  isSidebarCollapsed && 'justify-center px-0'
                )}
                title={isSidebarCollapsed ? item.name : undefined}
              >
                <Icon
                  className={cn(
                    'w-4 h-4 flex-shrink-0 transition-colors',
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-cyanAccent-400'
                  )}
                />
                {!isSidebarCollapsed && <span className="truncate text-[13px]">{item.name}</span>}

                {/* Tooltip for collapsed state */}
                {isSidebarCollapsed && (
                  <div className="absolute left-full ml-3 px-2.5 py-1 bg-navy-950 text-white text-xs rounded-md shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap border border-navy-800">
                    {item.name}
                  </div>
                )}
              </button>

              {/* Dynamic Sub-items for active module */}
              {isActive && item.subItems && !isSidebarCollapsed && (
                <div className="pl-7 pr-2 py-1 space-y-0.5 animate-in slide-in-from-top-2 duration-150">
                  {item.subItems.map((sub) => {
                    const isSubActive = isSubActiveCheck(item, sub);
                    return (
                      <button
                        key={sub.label}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSubItemClick(item, sub);
                        }}
                        className={cn(
                          'w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors text-left',
                          isSubActive
                            ? 'text-cyanAccent-400 bg-navy-800/80 font-bold'
                            : 'text-slate-400 hover:text-white hover:bg-navy-850'
                        )}
                      >
                        <span className={cn('w-1.5 h-1.5 rounded-full', isSubActive ? 'bg-cyanAccent-400' : 'bg-slate-500')} />
                        <span>{sub.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* User Footer Profile & Logout */}
      <div className="p-3 border-t border-navy-850 bg-navy-950/40 flex-shrink-0">
        <div
          onClick={() => setIsProfileModalOpen(true)}
          className={cn(
            'flex items-center gap-3 p-2 rounded-xl hover:bg-navy-800/80 cursor-pointer transition-colors group',
            isSidebarCollapsed && 'justify-center p-1'
          )}
        >
          <img
            src={user?.avatarUrl || userProfile.avatarUrl}
            alt={user?.name || userProfile.name}
            className="w-9 h-9 rounded-full object-cover border-2 border-brand-500 flex-shrink-0"
          />
          {!isSidebarCollapsed && (
            <div className="flex-1 min-w-0">
              <h5 className="text-xs font-bold text-white truncate group-hover:text-cyanAccent-400 transition-colors">
                {user?.name || userProfile.name}
              </h5>
              <p className="text-[11px] text-slate-400 truncate">{user?.role || userProfile.role}</p>
            </div>
          )}
        </div>

        {!isSidebarCollapsed ? (
          <button
            type="button"
            onClick={logout}
            className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-400 hover:text-rose-400 hover:bg-navy-800/60 rounded-lg transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={logout}
            className="w-full mt-2 flex items-center justify-center p-2 text-slate-400 hover:text-rose-400 hover:bg-navy-800/60 rounded-lg transition-colors"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
  );
};
