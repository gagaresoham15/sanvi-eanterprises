import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import {
  GitBranch,
  Building2,
  Phone,
  MapPin,
  Users,
  ArrowRight,
  CheckCircle2,
  Plus
} from 'lucide-react';

export const BranchesPage: React.FC = () => {
  const { selectedBranch, setSelectedBranch, setActiveNav, branches, setIsAddBranchModalOpen } = useApp();

  const realBranches = branches.filter((b) => b.id !== 'all');

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Branches Management</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Multi-branch operational network overview, revenue metrics and location managers
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAddBranchModalOpen(true)}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            Add Branch
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedBranch('all')}
            className="text-xs font-semibold"
          >
            View All Branches Consolidated
          </Button>
        </div>
      </div>

      {/* Network Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {realBranches.map((branch) => {
          const isSelected = selectedBranch === branch.id;
          return (
            <Card
              key={branch.id}
              className={`p-5 sm:p-6 space-y-4 transition-all ${
                isSelected
                  ? 'ring-2 ring-brand-500 border-transparent shadow-md'
                  : 'hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-600 flex items-center justify-center font-bold">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">{branch.name}</h3>
                    <span className="text-xs text-slate-500 font-medium">{branch.location}</span>
                  </div>
                </div>
                <StatusBadge status="Active" size="sm" />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Monthly Revenue</span>
                  <span className="text-base sm:text-lg font-bold text-slate-900 mt-0.5 block tabular-nums">
                    {formatCurrency(branch.totalRevenue || 500000)}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Active Staff</span>
                  <span className="text-base sm:text-lg font-bold text-brand-600 mt-0.5 block">
                    {branch.staffCount} Employees
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-600 pt-1">
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span><strong>Manager:</strong> {branch.manager}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span>{branch.phone}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                  <span className="leading-snug">{branch.address}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <Button
                  type="button"
                  variant={isSelected ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedBranch(branch.id)}
                  leftIcon={isSelected ? <CheckCircle2 className="w-3.5 h-3.5" /> : <GitBranch className="w-3.5 h-3.5" />}
                  className="text-xs"
                >
                  {isSelected ? 'Active Scope' : 'Switch to this Branch'}
                </Button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedBranch(branch.id);
                    setActiveNav('Dashboard');
                  }}
                  className="text-xs font-bold text-brand-600 hover:underline flex items-center gap-1"
                >
                  View Branch Dashboard <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
