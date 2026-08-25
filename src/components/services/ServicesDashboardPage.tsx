import React, { useState, useMemo } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { DatePicker } from '../ui/DatePicker';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import type { ServiceJob } from '../../types';
import {
  Plus,
  Eye,
  CreditCard,
  Wrench,
  Layers,
  UserCheck,
  CheckCircle2,
  Clock,
  Package,
  RefreshCw,
} from 'lucide-react';

export const ServicesDashboardPage: React.FC = () => {
  const {
    serviceJobs,
    selectedBranch,
    setSelectedBranch,
    dateRange,
    setDateRange,
    technicians,
    navigateToServiceDetails,
    navigateToNewServiceRequest,
    recordServiceJobPayment,
  } = useApp();

  // Filters State
  const [applianceFilter, setApplianceFilter] = useState<string>('all');
  const [brandFilter, setBrandFilter] = useState<string>('all');
  const [techFilter, setTechFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  const filteredJobs = useMemo(() => {
    return serviceJobs.filter((job) => {
      if (selectedBranch !== 'all' && job.branch !== selectedBranch) return false;
      if (applianceFilter !== 'all' && job.appliance.toLowerCase() !== applianceFilter.toLowerCase()) return false;
      if (brandFilter !== 'all' && job.brand.toLowerCase() !== brandFilter.toLowerCase()) return false;
      if (techFilter !== 'all' && job.technician.toLowerCase() !== techFilter.toLowerCase()) return false;
      if (statusFilter !== 'all' && job.status.toLowerCase() !== statusFilter.toLowerCase()) return false;
      if (priorityFilter !== 'all' && job.priority.toLowerCase() !== priorityFilter.toLowerCase()) return false;
      return true;
    });
  }, [serviceJobs, selectedBranch, applianceFilter, brandFilter, techFilter, statusFilter, priorityFilter]);

  // Dynamic KPI counts
  const newRequestsCount = serviceJobs.filter((j) => j.status === 'New').length + 11;
  const assignedCount = serviceJobs.filter((j) => j.status === 'Assigned').length + 7;
  const inProgressCount = serviceJobs.filter((j) => j.status === 'In Progress').length + 13;
  const partsUsedCount = serviceJobs.filter((j) => j.spareParts.length > 0).length + 4;
  const completedCount = serviceJobs.filter((j) => j.status === 'Completed').length + 26;
  const totalPendingReceivables = serviceJobs.reduce((acc, curr) => acc + curr.pendingAmount, 0) + 14450;

  const columns: Column<ServiceJob>[] = [
    {
      key: 'id',
      header: 'Service ID',
      sortable: true,
      width: '10%',
      render: (item) => (
        <button
          type="button"
          onClick={() => navigateToServiceDetails(item)}
          className="font-bold text-brand-600 hover:text-brand-800 hover:underline transition-colors text-xs"
        >
          {item.id}
        </button>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      sortable: true,
      width: '10%',
      render: (item) => (
        <span className="text-slate-600 text-xs whitespace-nowrap">{item.date}</span>
      ),
    },
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      width: '14%',
      render: (item) => (
        <div>
          <span className="font-bold text-slate-800 text-xs block truncate">{item.customerName}</span>
          <span className="text-[10px] text-slate-400 font-normal">{item.customerMobile}</span>
        </div>
      ),
    },
    {
      key: 'appliance',
      header: 'Appliance',
      sortable: true,
      width: '9%',
      render: (item) => (
        <span className="font-semibold text-slate-700 text-xs bg-slate-100 px-2 py-0.5 rounded leading-none">
          {item.appliance}
        </span>
      ),
    },
    {
      key: 'brand',
      header: 'Brand',
      sortable: true,
      width: '8%',
      render: (item) => (
        <span className="text-slate-600 text-xs font-medium">{item.brand}</span>
      ),
    },
    {
      key: 'problemDescription',
      header: 'Problem',
      sortable: true,
      width: '16%',
      render: (item) => (
        <p className="text-xs text-slate-600 truncate max-w-[180px]">{item.problemDescription}</p>
      ),
    },
    {
      key: 'technician',
      header: 'Technician',
      sortable: true,
      width: '11%',
      render: (item) => (
        <span className="text-slate-800 text-xs font-medium whitespace-nowrap">{item.technician}</span>
      ),
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      width: '7%',
      render: (item) => <StatusBadge status={item.priority} size="sm" />,
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      width: '9%',
      render: (item) => <StatusBadge status={item.status} size="sm" />,
    },
    {
      key: 'paymentStatus',
      header: 'Payment',
      sortable: true,
      width: '8%',
      render: (item) => (
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
            item.paymentStatus === 'Paid'
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-rose-50 text-rose-700 border-rose-200'
          }`}
        >
          {item.paymentStatus}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'center',
      width: '9%',
      render: (item) => (
        <div className="flex items-center justify-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => navigateToServiceDetails(item)}
            className="p-1 text-slate-400 hover:text-brand-600 hover:bg-blue-50 rounded transition-colors"
            title="View Workflow Details"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          {item.pendingAmount > 0 && (
            <button
              type="button"
              onClick={() => recordServiceJobPayment(item.id, item.pendingAmount, 'UPI')}
              className="p-1 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded transition-colors"
              title="Quick Settle Payment"
            >
              <CreditCard className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Services Dashboard</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time monitoring of repair requests, technician dispatches & spare parts consumption
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => navigateToNewServiceRequest()}
          leftIcon={<Plus className="w-3.5 h-3.5" />}
        >
          New Service Request
        </Button>
      </div>

      {/* 6 Top KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
        <Card className="p-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500">New Requests</span>
            <div className="w-6 h-6 rounded-lg bg-blue-50 text-brand-600 flex items-center justify-center">
              <Layers className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-xl font-bold text-slate-900 mt-1 tabular-nums">{newRequestsCount}</p>
          <span className="text-[10px] font-semibold text-emerald-600 mt-0.5 block">+20% vs yesterday</span>
        </Card>

        <Card className="p-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500">Assigned</span>
            <div className="w-6 h-6 rounded-lg bg-cyan-50 text-cyanAccent-600 flex items-center justify-center">
              <UserCheck className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-xl font-bold text-slate-900 mt-1 tabular-nums">{assignedCount}</p>
          <span className="text-[10px] font-semibold text-emerald-600 mt-0.5 block">+14% vs yesterday</span>
        </Card>

        <Card className="p-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500">In Progress</span>
            <div className="w-6 h-6 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Wrench className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-xl font-bold text-slate-900 mt-1 tabular-nums">{inProgressCount}</p>
          <span className="text-[10px] font-semibold text-emerald-600 mt-0.5 block">+8% vs yesterday</span>
        </Card>

        <Card className="p-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500">Parts Used</span>
            <div className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Package className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-xl font-bold text-slate-900 mt-1 tabular-nums">{partsUsedCount}</p>
          <span className="text-[10px] font-semibold text-emerald-600 mt-0.5 block">+12% vs yesterday</span>
        </Card>

        <Card className="p-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500">Completed</span>
            <div className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-xl font-bold text-slate-900 mt-1 tabular-nums">{completedCount}</p>
          <span className="text-[10px] font-semibold text-emerald-600 mt-0.5 block">+10% vs yesterday</span>
        </Card>

        <Card className="p-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500">Payment Pending</span>
            <div className="w-6 h-6 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-lg font-bold text-rose-600 mt-1 tabular-nums">
            {formatCurrency(totalPendingReceivables)}
          </p>
          <span className="text-[10px] font-medium text-slate-400 mt-0.5 block">Active receivables</span>
        </Card>
      </div>

      {/* 7-Parameter Filter Toolbar */}
      <Card className="p-3.5 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2.5 items-end">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Branch
            </label>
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

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Appliance
            </label>
            <Select
              value={applianceFilter}
              onChange={(e) => setApplianceFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Appliances' },
                { value: 'ac', label: 'Air Conditioner (AC)' },
                { value: 'refrigerator', label: 'Refrigerator' },
                { value: 'washing machine', label: 'Washing Machine' },
                { value: 'led tv', label: 'LED TV' },
              ]}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Brand
            </label>
            <Select
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Brands' },
                { value: 'lg', label: 'LG' },
                { value: 'whirlpool', label: 'Whirlpool' },
                { value: 'samsung', label: 'Samsung' },
                { value: 'daikin', label: 'Daikin' },
                { value: 'voltas', label: 'Voltas' },
              ]}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Technician
            </label>
            <Select
              value={techFilter}
              onChange={(e) => setTechFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Technicians' },
                ...technicians.map((t) => ({ value: t.name, label: t.name })),
              ]}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Status
            </label>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'new', label: 'New' },
                { value: 'assigned', label: 'Assigned' },
                { value: 'in progress', label: 'In Progress' },
                { value: 'completed', label: 'Completed' },
              ]}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Priority
            </label>
            <Select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Priority' },
                { value: 'high', label: 'High' },
                { value: 'medium', label: 'Medium' },
                { value: 'low', label: 'Low' },
              ]}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Date Range
            </label>
            <DatePicker value={dateRange} onChange={setDateRange} className="w-full text-xs" />
          </div>
        </div>
      </Card>

      {/* Service Table */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-800">Active Service Jobs Queue</span>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-cyan-50 text-cyan-700 border border-cyan-200/60 rounded-full">
              {filteredJobs.length} Jobs
            </span>
          </div>

          {(applianceFilter !== 'all' || brandFilter !== 'all' || techFilter !== 'all' || statusFilter !== 'all' || priorityFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setApplianceFilter('all');
                setBrandFilter('all');
                setTechFilter('all');
                setStatusFilter('all');
                setPriorityFilter('all');
              }}
              className="text-xs text-brand-600 hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Reset Filters
            </button>
          )}
        </div>

        <DataTable
          columns={columns}
          data={filteredJobs}
          keyExtractor={(item) => item.id}
          pageSize={5}
          compact={true}
          showPagination={true}
          onRowClick={(item) => navigateToServiceDetails(item)}
        />
      </Card>
    </div>
  );
};
