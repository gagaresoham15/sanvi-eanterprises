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
import type { PurchaseRecord } from '../../types';
import {
  Plus,
  Download,
  CreditCard,
  RefreshCw,
} from 'lucide-react';

export const PurchaseListPage: React.FC = () => {
  const {
    purchases,
    selectedBranch,
    setSelectedBranch,
    dateRange,
    setDateRange,
    suppliers,
    navigateToCreatePurchase,
    recordPurchasePayment,
    navigateToSupplier,
  } = useApp();

  const [supplierFilter, setSupplierFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredPurchases = useMemo(() => {
    return purchases.filter((p) => {
      if (selectedBranch !== 'all' && p.branch !== selectedBranch) return false;
      if (supplierFilter !== 'all' && p.supplierName.toLowerCase() !== supplierFilter.toLowerCase()) return false;
      if (statusFilter !== 'all' && p.paymentStatus.toLowerCase() !== statusFilter.toLowerCase()) return false;
      return true;
    });
  }, [purchases, selectedBranch, supplierFilter, statusFilter]);

  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Purchase ID,Date,Supplier,Branch,Items Count,Total Cost,Paid,Pending,Payment Status\r\n';
    filteredPurchases.forEach((p) => {
      csvContent += `"${p.id}","${p.date}","${p.supplierName}","${p.branchName}",${p.itemsCount},${p.totalCost},${p.paid},${p.pending},"${p.paymentStatus}"\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'ElectroHub_Purchase_Invoices.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const columns: Column<PurchaseRecord>[] = [
    {
      key: 'id',
      header: 'Purchase ID',
      sortable: true,
      width: '12%',
      render: (item) => (
        <span className="font-bold text-brand-600 font-mono text-xs">{item.id}</span>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      sortable: true,
      width: '12%',
      render: (item) => (
        <span className="text-slate-600 text-xs whitespace-nowrap">{item.date}</span>
      ),
    },
    {
      key: 'supplierName',
      header: 'Supplier',
      sortable: true,
      width: '20%',
      render: (item) => (
        <button
          type="button"
          onClick={() => navigateToSupplier(item.supplierName)}
          className="font-bold text-slate-800 hover:text-brand-600 hover:underline text-xs text-left truncate block"
        >
          {item.supplierName}
        </button>
      ),
    },
    {
      key: 'branch',
      header: 'Branch',
      sortable: true,
      width: '12%',
      render: (item) => (
        <span className="text-slate-600 text-xs font-medium">
          {item.branch === 'branch-1' ? 'Branch 1' : 'Branch 2'}
        </span>
      ),
    },
    {
      key: 'itemsCount',
      header: 'Items',
      sortable: true,
      align: 'center',
      width: '8%',
      render: (item) => (
        <span className="font-semibold text-slate-800 text-xs bg-slate-100 px-2 py-0.5 rounded">
          {item.itemsCount}
        </span>
      ),
    },
    {
      key: 'totalCost',
      header: 'Total Cost',
      sortable: true,
      align: 'right',
      width: '12%',
      render: (item) => (
        <span className="font-bold text-slate-900 text-xs sm:text-[13px] tabular-nums">
          {formatCurrency(item.totalCost)}
        </span>
      ),
    },
    {
      key: 'paid',
      header: 'Paid',
      sortable: true,
      align: 'right',
      width: '11%',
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
      width: '11%',
      render: (item) => (
        <span
          className={`font-semibold text-xs tabular-nums ${
            item.pending > 0 ? 'text-amber-600 font-bold' : 'text-slate-400'
          }`}
        >
          {formatCurrency(item.pending)}
        </span>
      ),
    },
    {
      key: 'paymentStatus',
      header: 'Status',
      sortable: true,
      width: '10%',
      render: (item) => <StatusBadge status={item.paymentStatus} size="sm" />,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'center',
      width: '8%',
      render: (item) => (
        <div className="flex items-center justify-center gap-1" onClick={(e) => e.stopPropagation()}>
          {item.pending > 0 && (
            <button
              type="button"
              onClick={() => recordPurchasePayment(item.id, item.pending, 'Bank Transfer')}
              className="p-1 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded transition-colors"
              title="Record Supplier Payment"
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
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Purchases</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage vendor purchase orders, wholesale receipts and supplier payables
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigateToCreatePurchase()}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            + New Purchase
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            Export
          </Button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <Card className="p-3.5 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Date Range
            </label>
            <DatePicker value={dateRange} onChange={setDateRange} className="w-full text-xs" />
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
                { value: 'branch-1', label: 'Branch 1 - Mumbai' },
                { value: 'branch-2', label: 'Branch 2 - Pune' },
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Supplier
            </label>
            <Select
              value={supplierFilter}
              onChange={(e) => setSupplierFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Suppliers' },
                ...suppliers.map((s) => ({ value: s.name, label: s.name })),
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Payment Status
            </label>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'paid', label: 'Paid' },
                { value: 'partial', label: 'Partial' },
                { value: 'pending', label: 'Pending' },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Purchases Data Table */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-800">Purchase Invoices</span>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-50 text-brand-700 border border-blue-200/60 rounded-full">
              {filteredPurchases.length} Invoices
            </span>
          </div>

          {(supplierFilter !== 'all' || statusFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSupplierFilter('all');
                setStatusFilter('all');
              }}
              className="text-xs text-brand-600 hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Reset Filters
            </button>
          )}
        </div>

        <DataTable
          columns={columns}
          data={filteredPurchases}
          keyExtractor={(item) => item.id}
          pageSize={5}
          compact={true}
          showPagination={true}
        />
      </Card>
    </div>
  );
};
