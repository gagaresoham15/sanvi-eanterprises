import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { demoAccounts } from '../../data/demoAccounts';
import type { UserRole } from '../../types';
import { ShieldCheck, ChevronDown, Check } from 'lucide-react';

export const RoleBadgeSwitcher: React.FC = () => {
  const { user, switchRole } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  const currentDemo = demoAccounts.find((a) => a.role === user.role) || demoAccounts[0];

  return (
    <div className="relative flex-shrink-0" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-full border text-[11px] font-bold transition-all shadow-2xs flex-shrink-0 ${currentDemo.badgeColor}`}
        title={`Current role: ${user.role}. Click to switch role.`}
      >
        <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
        <span className="hidden sm:inline truncate">{user.role}</span>
        <ChevronDown className="w-3 h-3 flex-shrink-0 opacity-70" />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 max-w-[calc(100vw-1.5rem)] bg-white rounded-xl border border-slate-200 shadow-xl z-50 py-2 divide-y divide-slate-100 animate-in fade-in-50 zoom-in-95 duration-150">
          <div className="px-3 py-1.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Quick Role Switcher (RBAC Demo)
            </span>
          </div>

          <div className="py-1">
            {demoAccounts.map((acc) => {
              const isSelected = acc.role === user.role;
              return (
                <button
                  key={acc.role}
                  type="button"
                  onClick={() => {
                    switchRole(acc.role as UserRole);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-left transition-colors ${
                    isSelected ? 'bg-blue-50/80 font-bold text-brand-700' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="text-xs font-bold block text-slate-900 leading-tight">
                      {acc.role}
                    </span>
                    <span className="text-[10px] text-slate-500 block truncate">
                      {acc.description}
                    </span>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-brand-600 flex-shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
