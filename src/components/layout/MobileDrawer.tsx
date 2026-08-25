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
  Zap,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import type { NavigationItem } from '../../types';
import { cn } from '../../utils/cn';

const NAV_ITEMS: { name: NavigationItem; icon: React.ElementType }[] = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Branches', icon: GitBranch },
  { name: 'Sales & Billing', icon: ReceiptText },
  { name: 'Customers', icon: Users },
  { name: 'Services', icon: Wrench },
  { name: 'Employees', icon: UserCheck },
  { name: 'Technicians', icon: HardHat },
  { name: 'Products', icon: Cpu },
  { name: 'Stock', icon: Package },
  { name: 'Spare Parts', icon: ToolIcon },
  { name: 'Purchases', icon: ShoppingCart },
  { name: 'Suppliers', icon: Truck },
  { name: 'Expenses', icon: TrendingDown },
  { name: 'Payments', icon: CreditCard },
  { name: 'Reports', icon: FileBarChart2 },
  { name: 'Settings', icon: SettingsIcon },
];

export const MobileDrawer: React.FC = () => {
  const { logout, isNavAllowed } = useAuth();
  const {
    isMobileDrawerOpen,
    setIsMobileDrawerOpen,
    activeNav,
    setActiveNav,
    userProfile,
    setIsProfileModalOpen,
  } = useApp();

  if (!isMobileDrawerOpen) return null;

  const visibleNavItems = NAV_ITEMS.filter((item) => isNavAllowed(item.name));

  return (
    <div className="fixed inset-0 z-50 md:hidden overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-navy-950/70 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in"
        onClick={() => setIsMobileDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-navy-900 shadow-2xl flex flex-col h-full z-10 animate-in slide-in-from-left duration-300">
        {/* Brand Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-navy-850 h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md">
              <Zap className="w-5 h-5 fill-white text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-wide">ElectroHub</h2>
              <p className="text-[10px] text-slate-400 font-medium">Electronics & Service ERP</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsMobileDrawerOpen(false)}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-navy-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav Links */}
        <div className="flex-1 overflow-y-auto py-3 px-3 space-y-1 sidebar-scrollbar">
          {visibleNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.name;

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setActiveNav(item.name);
                  setIsMobileDrawerOpen(false);
                }}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-150',
                  isActive
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30 font-semibold'
                    : 'text-slate-300 hover:bg-navy-800/80 hover:text-white'
                )}
              >
                <Icon
                  className={cn(
                    'w-4 h-4 flex-shrink-0',
                    isActive ? 'text-white' : 'text-slate-400'
                  )}
                />
                <span className="text-[13px]">{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* User Profile */}
        <div className="p-3 border-t border-navy-850 bg-navy-950/50">
          <div
            onClick={() => {
              setIsProfileModalOpen(true);
              setIsMobileDrawerOpen(false);
            }}
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-navy-800 cursor-pointer transition-colors"
          >
            <img
              src={userProfile.avatarUrl}
              alt={userProfile.name}
              className="w-9 h-9 rounded-full object-cover border-2 border-brand-500"
            />
            <div className="flex-1 min-w-0">
              <h5 className="text-xs font-bold text-white truncate">{userProfile.name}</h5>
              <p className="text-[11px] text-slate-400 truncate">{userProfile.role}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsMobileDrawerOpen(false);
              logout();
            }}
            className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-400 hover:text-rose-400 hover:bg-navy-800 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};
