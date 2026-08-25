import React, { useState, useRef, useEffect } from 'react';
import type { UserRole } from '../../types';
import {
  ShieldAlert,
  UserCheck,
  Building2,
  DollarSign,
  Wrench,
  Receipt,
  ChevronDown,
  Check
} from 'lucide-react';

interface RoleOption {
  role: UserRole;
  title: string;
  description: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  badgeBg: string;
}

export const ROLE_OPTIONS: RoleOption[] = [
  {
    role: 'Super Admin',
    title: 'Super Admin',
    description: 'Full system access & settings',
    icon: ShieldAlert,
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    badgeBg: 'bg-purple-100 text-purple-800',
  },
  {
    role: 'Admin',
    title: 'Admin',
    description: 'Manage branches, sales, services',
    icon: UserCheck,
    iconBg: 'bg-blue-50',
    iconColor: 'text-brand-600',
    badgeBg: 'bg-blue-100 text-brand-800',
  },
  {
    role: 'Branch Manager',
    title: 'Branch Manager',
    description: 'Manage branch operations & stock',
    icon: Building2,
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    badgeBg: 'bg-emerald-100 text-emerald-800',
  },
  {
    role: 'Accountant',
    title: 'Accountant',
    description: 'Access finance, payments & reports',
    icon: DollarSign,
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
    badgeBg: 'bg-amber-100 text-amber-800',
  },
  {
    role: 'Technician',
    title: 'Technician',
    description: 'Access assigned services & parts',
    icon: Wrench,
    iconBg: 'bg-cyan-50',
    iconColor: 'text-cyan-600',
    badgeBg: 'bg-cyan-100 text-cyan-800',
  },
  {
    role: 'Sales Executive',
    title: 'Sales Executive',
    description: 'Create sales & manage customers',
    icon: Receipt,
    iconBg: 'bg-rose-50',
    iconColor: 'text-rose-600',
    badgeBg: 'bg-rose-100 text-rose-800',
  },
];

interface RoleSelectDropdownProps {
  value: UserRole;
  onChange: (role: UserRole) => void;
  error?: string;
}

export const RoleSelectDropdown: React.FC<RoleSelectDropdownProps> = ({
  value,
  onChange,
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedRoleOption = ROLE_OPTIONS.find((r) => r.role === value) || ROLE_OPTIONS[0];
  const SelectedIcon = selectedRoleOption.icon;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-xs font-bold text-slate-700 mb-1.5">
        Select Your Role <span className="text-rose-500">*</span>
      </label>

      {/* Selected Box Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left transition-all ${
          isOpen
            ? 'border-brand-500 ring-2 ring-brand-500/20 bg-white shadow-sm'
            : error
            ? 'border-rose-400 bg-rose-50/20'
            : 'border-slate-200 bg-slate-50/60 hover:bg-white hover:border-slate-300'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-8 h-8 rounded-lg ${selectedRoleOption.iconBg} ${selectedRoleOption.iconColor} flex items-center justify-center flex-shrink-0`}
          >
            <SelectedIcon className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="font-bold text-slate-900 text-xs sm:text-[13px] block truncate">
              {selectedRoleOption.title}
            </span>
            <span className="text-[11px] text-slate-500 block truncate">
              {selectedRoleOption.description}
            </span>
          </div>
        </div>

        <ChevronDown
          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-brand-600' : ''
          }`}
        />
      </button>

      {error && <p className="text-[11px] text-rose-500 mt-1 font-medium">{error}</p>}

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-xl border border-slate-200 shadow-xl z-50 py-1.5 max-h-72 overflow-y-auto divide-y divide-slate-100 animate-in fade-in-50 zoom-in-95 duration-150">
          {ROLE_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const isSelected = opt.role === value;
            return (
              <button
                key={opt.role}
                type="button"
                onClick={() => {
                  onChange(opt.role);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between p-2.5 text-left transition-colors ${
                  isSelected ? 'bg-blue-50/70 text-brand-900' : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-lg ${opt.iconBg} ${opt.iconColor} flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-bold text-xs sm:text-[13px] block truncate text-slate-900">
                      {opt.title}
                    </span>
                    <span className="text-[10px] sm:text-[11px] text-slate-500 block truncate">
                      {opt.description}
                    </span>
                  </div>
                </div>

                {isSelected && <Check className="w-4 h-4 text-brand-600 flex-shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
