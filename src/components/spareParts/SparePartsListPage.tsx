import React, { useState, useMemo } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import type { SparePartInventoryItem } from '../../types';
import {
  Plus,
  Download,
  Search,
  Wrench,
  History
} from 'lucide-react';

export const SparePartsListPage: React.FC = () => {
  const {
    sparePartInventory,
    selectedBranch,
    setSelectedBranch,
    setIsAddSparePartInventoryModalOpen,
    setSparePartsSubView,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredParts = useMemo(() => {
    return sparePartInventory.filter((p) => {
      if (selectedBranch !== 'all' && p.branch !== selectedBranch) return false;
      if (categoryFilter !== 'all' && p.category.toLowerCase() !== categoryFilter.toLowerCase()) return false;
      if (statusFilter !== 'all' && p.status.toLowerCase() !== statusFilter.toLowerCase()) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          p.partName.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [sparePartInventory, selectedBranch, categoryFilter, statusFilter, searchQuery]);

  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Part Name,Category,Brand,Branch,Stock,Min Stock,Purchase Cost,Selling Price,Status\r\n';
    filteredParts.forEach((p) => {
      csvContent += `"${p.partName}","${p.category}","${p.brand}","${p.branchName}",${p.stock},${p.minStock},${p.purchaseCost},${p.sellingPrice},"${p.status}"\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'ElectroHub_Spare_Parts.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const columns: Column<SparePartInventoryItem>[] = [
    {
      key: 'partName',
      header: 'Part Name',
      sortable: true,
      width: '24%',
      render: (item) => (
        <div className="flex items-center gap-2 py-0.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
            <Wrench className="w-3.5 h-3.5" />
          </div>
          <div>
            <span className="font-bold text-slate-800 text-xs sm:text-[13px] block truncate max-w-[200px]">
              {item.partName}
            </span>
            <span className="text-[10px] text-slate-400 font-normal">{item.brand}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      sortable: true,
      width: '16%',
      render: (item) => (
        <span className="font-semibold text-slate-700 text-xs bg-slate-100 px-2 py-0.5 rounded leading-none">
          {item.category}
        </span>
      ),
    },
    {
      key: 'branch',
      header: 'Branch',
      sortable: true,
      width: '14%',
      render: (item) => (
        <span className="text-slate-600 text-xs font-medium">
          {item.branch === 'branch-1' ? 'Branch 1' : 'Branch 2'}
        </span>
      ),
    },
    {
      key: 'stock',
      header: 'Stock',
      sortable: true,
      align: 'center',
      width: '10%',
      render: (item) => (
        <span
          className={`font-bold text-xs ${
            item.stock === 0
              ? 'text-rose-600'
              : item.stock <= item.minStock
              ? 'text-amber-600'
              : 'text-emerald-600'
          }`}
        >
          {item.stock}
        </span>
      ),
    },
    {
      key: 'minStock',
      header: 'Min. Stock',
      sortable: true,
      align: 'center',
      width: '11%',
      render: (item) => (
        <span className="text-slate-500 font-medium text-xs">{item.minStock}</span>
      ),
    },
    {
      key: 'purchaseCost',
      header: 'Purchase Cost',
      sortable: true,
      align: 'right',
      width: '13%',
      render: (item) => (
        <span className="font-bold text-slate-800 text-xs sm:text-[13px] tabular-nums">
          {formatCurrency(item.purchaseCost)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      width: '12%',
      render: (item) => <StatusBadge status={item.status} size="sm" />,
    },
  ];

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Spare Parts</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage compressor parts, refrigerants, motors, timers and repair materials
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSparePartsSubView('usage')}
            leftIcon={<History className="w-3.5 h-3.5 text-brand-600" />}
          >
            Usage History
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAddSparePartInventoryModalOpen(true)}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            + Add Part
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Category
            </label>
            <Select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Categories' },
                { value: 'ac parts', label: 'AC Parts' },
                { value: 'refrigerator parts', label: 'Refrigerator Parts' },
                { value: 'wm parts', label: 'Washing Machine Parts' },
                { value: 'tv parts', label: 'TV Parts' },
                { value: 'general', label: 'General' },
              ]}
            />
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
              Stock Status
            </label>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'in stock', label: 'In Stock' },
                { value: 'low stock', label: 'Low Stock' },
                { value: 'out of stock', label: 'Out of Stock' },
              ]}
            />
          </div>
        </div>

        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Search spare parts by name, brand or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
          />
        </div>
      </Card>

      {/* Spare Parts Table */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-slate-100">
          <span className="text-sm font-bold text-slate-800">Spare Parts Inventory</span>
          <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/60 rounded-full">
            {filteredParts.length} Components
          </span>
        </div>

        <DataTable
          columns={columns}
          data={filteredParts}
          keyExtractor={(item) => item.id}
          pageSize={5}
          compact={true}
          showPagination={true}
        />
      </Card>
    </div>
  );
};
