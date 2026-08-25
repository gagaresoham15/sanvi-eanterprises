import React, { useMemo } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import type { Technician } from '../../types';
import {
  HardHat,
  Star,
  Eye,
  Plus
} from 'lucide-react';

export const TechnicianListPage: React.FC = () => {
  const {
    technicians,
    selectedBranch,
    setSelectedBranch,
    navigateToTechnician,
    setIsAddEmployeeModalOpen,
  } = useApp();

  const filteredTechs = useMemo(() => {
    if (selectedBranch === 'all') return technicians;
    return technicians.filter((t) => t.branch === selectedBranch);
  }, [technicians, selectedBranch]);

  // Aggregate stats
  const totalAssigned = filteredTechs.reduce((acc, t) => acc + t.assignedJobs, 0);
  const totalCompleted = filteredTechs.reduce((acc, t) => acc + t.completedJobs, 0);
  const totalPending = filteredTechs.reduce((acc, t) => acc + t.pendingJobs, 0);
  const totalRevenue = filteredTechs.reduce((acc, t) => acc + t.revenue, 0);

  const columns: Column<Technician>[] = [
    {
      key: 'name',
      header: 'Technician',
      sortable: true,
      width: '22%',
      render: (item) => (
        <div className="flex items-center gap-2.5 py-0.5">
          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 text-brand-600 font-bold border border-slate-200">
            <HardHat className="w-4 h-4" />
          </div>
          <div>
            <button
              type="button"
              onClick={() => navigateToTechnician(item)}
              className="font-bold text-brand-600 hover:text-brand-800 hover:underline transition-colors text-xs sm:text-[13px] block text-left"
            >
              {item.name}
            </button>
            <span className="text-[10px] text-slate-400 font-normal">{item.role}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'branch',
      header: 'Branch',
      sortable: true,
      width: '13%',
      render: (item) => (
        <span className="text-slate-600 text-xs font-medium whitespace-nowrap">
          {item.branch === 'branch-1' ? 'Branch 1' : 'Branch 2'}
        </span>
      ),
    },
    {
      key: 'assignedJobs',
      header: 'Assigned Jobs',
      sortable: true,
      align: 'center',
      width: '12%',
      render: (item) => (
        <span className="font-bold text-slate-800 text-xs">{item.assignedJobs}</span>
      ),
    },
    {
      key: 'completedJobs',
      header: 'Completed Jobs',
      sortable: true,
      align: 'center',
      width: '13%',
      render: (item) => (
        <span className="font-bold text-emerald-600 text-xs bg-emerald-50 px-2 py-0.5 rounded">
          {item.completedJobs}
        </span>
      ),
    },
    {
      key: 'pendingJobs',
      header: 'Pending Jobs',
      sortable: true,
      align: 'center',
      width: '11%',
      render: (item) => (
        <span
          className={`font-bold text-xs px-2 py-0.5 rounded ${
            item.pendingJobs > 0 ? 'text-amber-700 bg-amber-50' : 'text-slate-400'
          }`}
        >
          {item.pendingJobs}
        </span>
      ),
    },
    {
      key: 'revenue',
      header: 'Revenue',
      sortable: true,
      align: 'right',
      width: '13%',
      render: (item) => (
        <span className="font-bold text-slate-800 text-xs sm:text-[13px] tabular-nums">
          {formatCurrency(item.revenue)}
        </span>
      ),
    },
    {
      key: 'rating',
      header: 'Performance',
      sortable: true,
      align: 'center',
      width: '12%',
      render: (item) => (
        <div className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200/60 px-2 py-0.5 rounded-full text-xs font-bold">
          <span>{item.rating}</span>
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      width: '9%',
      render: (item) => <StatusBadge status={item.status} size="sm" />,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'center',
      width: '8%',
      render: (item) => (
        <div className="flex items-center justify-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => navigateToTechnician(item)}
            className="p-1 text-slate-400 hover:text-brand-600 hover:bg-blue-50 rounded transition-colors"
            title="View Performance Analytics"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Technicians Directory</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            On-field technician rosters, performance ratings, job queues and generated revenue
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setIsAddEmployeeModalOpen(true)}
          leftIcon={<Plus className="w-3.5 h-3.5" />}
        >
          Add Technician
        </Button>
      </div>

      {/* 5 Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <Card className="p-3.5">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Total Technicians</span>
          <p className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {filteredTechs.length}
          </p>
        </Card>

        <Card className="p-3.5">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Assigned Jobs</span>
          <p className="text-xl sm:text-2xl font-bold text-brand-600 mt-1 tabular-nums">
            {totalAssigned}
          </p>
        </Card>

        <Card className="p-3.5">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Completed Jobs</span>
          <p className="text-xl sm:text-2xl font-bold text-emerald-600 mt-1 tabular-nums">
            {totalCompleted}
          </p>
        </Card>

        <Card className="p-3.5">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Pending Jobs</span>
          <p className="text-xl sm:text-2xl font-bold text-amber-600 mt-1 tabular-nums">
            {totalPending}
          </p>
        </Card>

        <Card className="p-3.5 col-span-2 sm:col-span-1">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Total Revenue</span>
          <p className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {formatCurrency(totalRevenue)}
          </p>
        </Card>
      </div>

      {/* Technician Data Table */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-800">Technicians Roster</span>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-cyan-50 text-cyan-700 border border-cyan-200/60 rounded-full">
              {filteredTechs.length} Technicians
            </span>
          </div>

          <div className="w-48">
            <Select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value as any)}
              options={[
                { value: 'all', label: 'All Branches' },
                { value: 'branch-1', label: 'Branch 1 - Mumbai' },
                { value: 'branch-2', label: 'Branch 2 - Pune' },
              ]}
            />
          </div>
        </div>

        <DataTable
          columns={columns}
          data={filteredTechs}
          keyExtractor={(item) => item.id}
          pageSize={5}
          compact={true}
          showPagination={true}
          onRowClick={(item) => navigateToTechnician(item)}
        />
      </Card>
    </div>
  );
};
