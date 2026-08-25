import React, { useState, useMemo } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { DatePicker } from '../ui/DatePicker';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { useApp } from '../../context/AppContext';
import type { StockMovementRecord } from '../../types';
import {
  Download,
  ArrowLeft,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Wrench,
  SlidersHorizontal,
  ArrowRightLeft
} from 'lucide-react';

export const StockMovementPage: React.FC = () => {
  const {
    stockMovements,
    selectedBranch,
    setSelectedBranch,
    dateRange,
    setDateRange,
    setStockSubView,
  } = useApp();

  const [typeFilter, setTypeFilter] = useState('all');

  const filteredMovements = useMemo(() => {
    return stockMovements.filter((m) => {
      if (selectedBranch !== 'all' && m.branch !== selectedBranch) return false;
      if (typeFilter !== 'all' && m.type.toLowerCase() !== typeFilter.toLowerCase()) return false;
      return true;
    });
  }, [stockMovements, selectedBranch, typeFilter]);

  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Date,Product,Branch,Movement Type,Quantity,Previous Stock,New Stock,Reference,User\r\n';
    filteredMovements.forEach((m) => {
      csvContent += `"${m.date}","${m.productName}","${m.branchName}","${m.type}",${m.quantity},${m.previousStock},${m.newStock},"${m.reference}","${m.user}"\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'ElectroHub_Stock_Movements.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getTypeBadge = (type: StockMovementRecord['type']) => {
    switch (type) {
      case 'Purchase':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            <TrendingUp className="w-3 h-3" /> Purchase
          </span>
        );
      case 'Sale':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-brand-700 border border-blue-200">
            <TrendingDown className="w-3 h-3" /> Sale
          </span>
        );
      case 'Service Usage':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
            <Wrench className="w-3 h-3" /> Service Usage
          </span>
        );
      case 'Branch Transfer':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200">
            <ArrowRightLeft className="w-3 h-3" /> Transfer
          </span>
        );
      case 'Adjustment':
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
            <SlidersHorizontal className="w-3 h-3" /> Adjustment
          </span>
        );
    }
  };

  const columns: Column<StockMovementRecord>[] = [
    {
      key: 'date',
      header: 'Date',
      sortable: true,
      width: '12%',
      render: (item) => (
        <span className="text-slate-600 text-xs font-medium whitespace-nowrap">{item.date}</span>
      ),
    },
    {
      key: 'productName',
      header: 'Product',
      sortable: true,
      width: '24%',
      render: (item) => (
        <span className="font-bold text-slate-800 text-xs sm:text-[13px] block truncate">{item.productName}</span>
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
      key: 'type',
      header: 'Movement Type',
      sortable: true,
      width: '15%',
      render: (item) => getTypeBadge(item.type),
    },
    {
      key: 'quantity',
      header: 'Quantity',
      sortable: true,
      align: 'center',
      width: '10%',
      render: (item) => (
        <span
          className={`font-bold text-xs tabular-nums px-2 py-0.5 rounded ${
            item.quantity > 0
              ? 'text-emerald-700 bg-emerald-50'
              : 'text-rose-700 bg-rose-50'
          }`}
        >
          {item.quantity > 0 ? `+${item.quantity}` : item.quantity}
        </span>
      ),
    },
    {
      key: 'previousStock',
      header: 'Previous Stock',
      sortable: true,
      align: 'center',
      width: '11%',
      render: (item) => (
        <span className="text-slate-500 text-xs">{item.previousStock}</span>
      ),
    },
    {
      key: 'newStock',
      header: 'New Stock',
      sortable: true,
      align: 'center',
      width: '10%',
      render: (item) => (
        <span className="font-bold text-slate-900 text-xs">{item.newStock}</span>
      ),
    },
    {
      key: 'reference',
      header: 'Reference',
      sortable: true,
      width: '12%',
      render: (item) => (
        <span className="font-mono text-brand-600 font-bold text-xs bg-slate-100 px-2 py-0.5 rounded">
          {item.reference}
        </span>
      ),
    },
    {
      key: 'user',
      header: 'User',
      sortable: true,
      width: '9%',
      render: (item) => (
        <span className="text-slate-600 text-xs">{item.user}</span>
      ),
    },
  ];

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setStockSubView('overview')}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            title="Back to Stock Overview"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Stock Movement Ledger</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Complete audit trail of stock receipts, customer sales, service consumption & transfers
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handleExportCSV}
          leftIcon={<Download className="w-3.5 h-3.5" />}
        >
          Export
        </Button>
      </div>

      {/* Filter Toolbar */}
      <Card className="p-3.5 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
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
              Movement Type
            </label>
            <Select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Types' },
                { value: 'purchase', label: 'Purchase (+)' },
                { value: 'sale', label: 'Sale (-)' },
                { value: 'service usage', label: 'Service Usage (-)' },
                { value: 'branch transfer', label: 'Branch Transfer' },
                { value: 'adjustment', label: 'Adjustment (+/-)' },
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Date Range
            </label>
            <DatePicker value={dateRange} onChange={setDateRange} className="w-full text-xs" />
          </div>
        </div>
      </Card>

      {/* Movement Table */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-800">Movement Audit Trail</span>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-50 text-brand-700 border border-blue-200/60 rounded-full">
              {filteredMovements.length} Entries
            </span>
          </div>

          {typeFilter !== 'all' && (
            <button
              type="button"
              onClick={() => setTypeFilter('all')}
              className="text-xs text-brand-600 hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Reset Filter
            </button>
          )}
        </div>

        <DataTable
          columns={columns}
          data={filteredMovements}
          keyExtractor={(item) => item.id}
          pageSize={5}
          compact={true}
          showPagination={true}
        />
      </Card>
    </div>
  );
};
