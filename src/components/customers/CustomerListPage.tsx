import React, { useState, useMemo } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import type { Customer } from '../../types';
import {
  Plus,
  Search,
  Eye,
  ShoppingCart,
  RefreshCw,
} from 'lucide-react';

export const CustomerListPage: React.FC = () => {
  const {
    customers,
    selectedBranch,
    setSelectedBranch,
    navigateToCustomer,
    navigateToCreateSale,
    setIsAddCustomerModalOpen,
  } = useApp();

  // Filters State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [purchaseFilter, setPurchaseFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [pendingFilter, setPendingFilter] = useState<string>('all');

  const filteredCustomers = useMemo(() => {
    return customers.filter((c) => {
      // Branch filter
      if (selectedBranch !== 'all' && c.branch !== selectedBranch) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          c.name.toLowerCase().includes(q) ||
          c.mobile.includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q);
        if (!matches) return false;
      }
      // Purchase filter
      if (purchaseFilter === 'high' && c.totalPurchases < 50000) return false;
      if (purchaseFilter === 'mid' && (c.totalPurchases < 20000 || c.totalPurchases >= 50000)) return false;
      if (purchaseFilter === 'low' && c.totalPurchases >= 20000) return false;

      // Pending filter
      if (pendingFilter === 'pending' && c.pendingPayment <= 0) return false;
      if (pendingFilter === 'cleared' && c.pendingPayment > 0) return false;

      // Services filter
      if (serviceFilter === 'has_services' && c.totalServices <= 0) return false;
      if (serviceFilter === 'no_services' && c.totalServices > 0) return false;

      return true;
    });
  }, [customers, selectedBranch, searchQuery, purchaseFilter, pendingFilter, serviceFilter]);

  const columns: Column<Customer>[] = [
    {
      key: 'name',
      header: 'Customer Name',
      sortable: true,
      width: '20%',
      render: (item) => (
        <div className="py-0.5">
          <button
            type="button"
            onClick={() => navigateToCustomer(item)}
            className="font-bold text-brand-600 hover:text-brand-800 hover:underline transition-colors text-xs sm:text-[13px] block text-left"
          >
            {item.name}
          </button>
          <span className="text-[11px] text-slate-400 font-normal">{item.email}</span>
        </div>
      ),
    },
    {
      key: 'mobile',
      header: 'Mobile',
      sortable: true,
      width: '13%',
      render: (item) => (
        <span className="text-slate-700 font-medium text-xs whitespace-nowrap">{item.mobile}</span>
      ),
    },
    {
      key: 'branch',
      header: 'Branch',
      sortable: true,
      width: '12%',
      render: (item) => (
        <span className="text-slate-600 text-xs font-medium whitespace-nowrap">
          {item.branch === 'branch-1' ? 'Branch 1' : 'Branch 2'}
        </span>
      ),
    },
    {
      key: 'totalPurchases',
      header: 'Total Purchases',
      sortable: true,
      align: 'right',
      width: '14%',
      render: (item) => (
        <span className="font-bold text-slate-800 text-xs sm:text-[13px] tabular-nums">
          {formatCurrency(item.totalPurchases)}
        </span>
      ),
    },
    {
      key: 'totalServices',
      header: 'Total Services',
      sortable: true,
      align: 'right',
      width: '13%',
      render: (item) => (
        <span className="font-semibold text-cyanAccent-600 text-xs tabular-nums">
          {formatCurrency(item.totalServices)}
        </span>
      ),
    },
    {
      key: 'pendingPayment',
      header: 'Pending Balance',
      sortable: true,
      align: 'right',
      width: '13%',
      render: (item) => (
        <span
          className={`font-bold text-xs tabular-nums ${
            item.pendingPayment > 0 ? 'text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded' : 'text-slate-400'
          }`}
        >
          {formatCurrency(item.pendingPayment)}
        </span>
      ),
    },
    {
      key: 'lastActivity',
      header: 'Last Activity',
      sortable: true,
      width: '11%',
      render: (item) => (
        <span className="text-slate-500 font-medium text-xs whitespace-nowrap">{item.lastActivity}</span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'center',
      width: '11%',
      render: (item) => (
        <div className="flex items-center justify-center gap-1.5" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => navigateToCustomer(item)}
            className="p-1 text-slate-400 hover:text-brand-600 hover:bg-blue-50 rounded transition-colors"
            title="View 360 Profile"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => navigateToCreateSale(item)}
            className="p-1 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded transition-colors"
            title="Create New Sale for Customer"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Customers Directory</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage customer accounts, sales ledgers, and appliance service history
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setIsAddCustomerModalOpen(true)}
          leftIcon={<Plus className="w-3.5 h-3.5" />}
        >
          Add Customer
        </Button>
      </div>

      {/* Filter Toolbar */}
      <Card className="p-3.5 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          <div className="lg:col-span-1">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Search Customer
            </label>
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                type="text"
                placeholder="Search name, phone, city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Branch
            </label>
            <Select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value as any)}
              options={[
                { value: 'all', label: 'All Branches' },
                { value: 'branch-1', label: 'Branch 1 - Mumbai Main' },
                { value: 'branch-2', label: 'Branch 2 - Pune East' },
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Total Purchase
            </label>
            <Select
              value={purchaseFilter}
              onChange={(e) => setPurchaseFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Purchases' },
                { value: 'high', label: '> ₹50,000' },
                { value: 'mid', label: '₹20,000 - ₹50,000' },
                { value: 'low', label: '< ₹20,000' },
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Total Services
            </label>
            <Select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Services' },
                { value: 'has_services', label: 'Has Service History' },
                { value: 'no_services', label: 'No Services' },
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Pending Balance
            </label>
            <Select
              value={pendingFilter}
              onChange={(e) => setPendingFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Balances' },
                { value: 'pending', label: 'Has Pending Balance' },
                { value: 'cleared', label: 'Fully Paid (Zero Balance)' },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Customer Data Table */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-800">All Customers</span>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-50 text-brand-700 border border-blue-200/60 rounded-full">
              {filteredCustomers.length} Records
            </span>
          </div>

          {(searchQuery || purchaseFilter !== 'all' || serviceFilter !== 'all' || pendingFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setPurchaseFilter('all');
                setServiceFilter('all');
                setPendingFilter('all');
              }}
              className="text-xs text-brand-600 hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Reset Filters
            </button>
          )}
        </div>

        <DataTable
          columns={columns}
          data={filteredCustomers}
          keyExtractor={(item) => item.id}
          pageSize={5}
          compact={true}
          showPagination={true}
          onRowClick={(item) => navigateToCustomer(item)}
        />
      </Card>
    </div>
  );
};
