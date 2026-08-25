import React, { useState, useMemo } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import type { Supplier } from '../../types';
import {
  Plus,
  Search,
  Eye,
  Truck,
  RefreshCw
} from 'lucide-react';

export const SupplierListPage: React.FC = () => {
  const {
    suppliers,
    navigateToSupplier,
    setIsAddSupplierModalOpen,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((s) => {
      if (statusFilter !== 'all' && s.status.toLowerCase() !== statusFilter.toLowerCase()) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          s.name.toLowerCase().includes(q) ||
          s.contactPerson.toLowerCase().includes(q) ||
          s.phone.includes(q) ||
          s.email.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [suppliers, statusFilter, searchQuery]);

  const columns: Column<Supplier>[] = [
    {
      key: 'name',
      header: 'Supplier Name',
      sortable: true,
      width: '24%',
      render: (item) => (
        <div className="flex items-center gap-2.5 py-0.5">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-brand-600 flex items-center justify-center flex-shrink-0">
            <Truck className="w-4 h-4" />
          </div>
          <div>
            <button
              type="button"
              onClick={() => navigateToSupplier(item)}
              className="font-bold text-brand-600 hover:text-brand-800 hover:underline transition-colors text-xs sm:text-[13px] block text-left"
            >
              {item.name}
            </button>
            <span className="text-[10px] text-slate-400 font-normal">{item.contactPerson}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'phone',
      header: 'Contact',
      sortable: true,
      width: '20%',
      render: (item) => (
        <div>
          <span className="font-semibold text-slate-800 text-xs block">{item.phone}</span>
          <span className="text-[10px] text-slate-400 font-normal truncate max-w-[140px] block">{item.email}</span>
        </div>
      ),
    },
    {
      key: 'totalPurchases',
      header: 'Total Purchases',
      sortable: true,
      align: 'right',
      width: '16%',
      render: (item) => (
        <span className="font-bold text-slate-900 text-xs sm:text-[13px] tabular-nums">
          {formatCurrency(item.totalPurchases)}
        </span>
      ),
    },
    {
      key: 'paid',
      header: 'Paid',
      sortable: true,
      align: 'right',
      width: '14%',
      render: (item) => (
        <span className="font-semibold text-emerald-600 text-xs tabular-nums">
          {formatCurrency(item.paid)}
        </span>
      ),
    },
    {
      key: 'pending',
      header: 'Pending',
      sortable: true,
      align: 'right',
      width: '14%',
      render: (item) => (
        <span
          className={`font-semibold text-xs tabular-nums ${
            item.pending > 0 ? 'text-rose-600 font-bold' : 'text-slate-400'
          }`}
        >
          {formatCurrency(item.pending)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      width: '10%',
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
            onClick={() => navigateToSupplier(item)}
            className="p-1 text-slate-400 hover:text-brand-600 hover:bg-blue-50 rounded transition-colors"
            title="View Supplier Profile"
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
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Suppliers</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage electronic distributors, manufacturers, wholesale orders and payables
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setIsAddSupplierModalOpen(true)}
          leftIcon={<Plus className="w-3.5 h-3.5" />}
        >
          + Add Supplier
        </Button>
      </div>

      {/* Filter & Search Toolbar */}
      <Card className="p-3.5 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2 relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search supplier by company name, contact person, phone or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
            />
          </div>

          <div>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive' },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Suppliers Table */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-800">Vendor Directory</span>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-50 text-brand-700 border border-blue-200/60 rounded-full">
              {filteredSuppliers.length} Suppliers
            </span>
          </div>

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs text-brand-600 hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Reset Search
            </button>
          )}
        </div>

        <DataTable
          columns={columns}
          data={filteredSuppliers}
          keyExtractor={(item) => item.id}
          pageSize={5}
          compact={true}
          showPagination={true}
          onRowClick={(item) => navigateToSupplier(item)}
        />
      </Card>
    </div>
  );
};
