import React, { useState, useMemo } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import type { ProductItem } from '../../types';
import {
  Plus,
  Download,
  Search,
  RefreshCw,
  Cpu,
  ArrowRightLeft
} from 'lucide-react';

export const ProductListPage: React.FC = () => {
  const {
    productItems,
    selectedBranch,
    setSelectedBranch,
    setIsAddProductModalOpen,
    navigateToStockTransfer,
  } = useApp();

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [brandFilter, setBrandFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredProducts = useMemo(() => {
    return productItems.filter((p) => {
      if (selectedBranch !== 'all' && p.branch !== selectedBranch) return false;
      if (categoryFilter !== 'all' && p.category.toLowerCase() !== categoryFilter.toLowerCase()) return false;
      if (brandFilter !== 'all' && p.brand.toLowerCase() !== brandFilter.toLowerCase()) return false;
      if (statusFilter !== 'all' && p.status.toLowerCase() !== statusFilter.toLowerCase()) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.model.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [productItems, selectedBranch, categoryFilter, brandFilter, statusFilter, searchQuery]);

  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Product Name,Category,Brand,Model,SKU,Selling Price,Purchase Cost,Stock,Min Stock,Branch,Status\r\n';
    filteredProducts.forEach((p) => {
      csvContent += `"${p.name}","${p.category}","${p.brand}","${p.model}","${p.sku}",${p.sellingPrice},${p.purchaseCost},${p.currentStock},${p.minStock},"${p.branchName}","${p.status}"\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'ElectroHub_Product_Inventory.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const columns: Column<ProductItem>[] = [
    {
      key: 'name',
      header: 'Product Name',
      sortable: true,
      width: '20%',
      render: (item) => (
        <div className="flex items-center gap-2 py-0.5">
          <div className="w-7 h-7 rounded-lg bg-blue-50 text-brand-600 flex items-center justify-center flex-shrink-0">
            <Cpu className="w-3.5 h-3.5" />
          </div>
          <div>
            <span className="font-bold text-slate-800 text-xs sm:text-[13px] block truncate max-w-[200px]">
              {item.name}
            </span>
            <span className="text-[10px] text-slate-400 font-mono">{item.sku}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      sortable: true,
      width: '12%',
      render: (item) => (
        <span className="font-semibold text-slate-700 text-xs bg-slate-100 px-2 py-0.5 rounded leading-none">
          {item.category}
        </span>
      ),
    },
    {
      key: 'brand',
      header: 'Brand',
      sortable: true,
      width: '9%',
      render: (item) => (
        <span className="text-slate-800 text-xs font-semibold">{item.brand}</span>
      ),
    },
    {
      key: 'model',
      header: 'Model',
      sortable: true,
      width: '9%',
      render: (item) => (
        <span className="text-slate-600 text-xs font-mono">{item.model}</span>
      ),
    },
    {
      key: 'sellingPrice',
      header: 'Selling Price',
      sortable: true,
      align: 'right',
      width: '11%',
      render: (item) => (
        <span className="font-bold text-slate-900 text-xs sm:text-[13px] tabular-nums">
          {formatCurrency(item.sellingPrice)}
        </span>
      ),
    },
    {
      key: 'purchaseCost',
      header: 'Purchase Cost',
      sortable: true,
      align: 'right',
      width: '11%',
      render: (item) => (
        <span className="font-semibold text-slate-600 text-xs tabular-nums">
          {formatCurrency(item.purchaseCost)}
        </span>
      ),
    },
    {
      key: 'currentStock',
      header: 'Stock',
      sortable: true,
      align: 'center',
      width: '7%',
      render: (item) => (
        <span
          className={`font-bold text-xs ${
            item.currentStock === 0
              ? 'text-rose-600'
              : item.currentStock <= item.minStock
              ? 'text-amber-600'
              : 'text-emerald-600'
          }`}
        >
          {item.currentStock}
        </span>
      ),
    },
    {
      key: 'minStock',
      header: 'Min. Stock',
      sortable: true,
      align: 'center',
      width: '8%',
      render: (item) => (
        <span className="text-slate-500 font-medium text-xs">{item.minStock}</span>
      ),
    },
    {
      key: 'branch',
      header: 'Branch',
      sortable: true,
      width: '9%',
      render: (item) => (
        <span className="text-slate-600 text-xs font-medium">
          {item.branch === 'branch-1' ? 'Branch 1' : 'Branch 2'}
        </span>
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
      width: '7%',
      render: (item) => (
        <div className="flex items-center justify-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => navigateToStockTransfer(item)}
            className="p-1 text-slate-400 hover:text-brand-600 hover:bg-blue-50 rounded transition-colors"
            title="Transfer Stock to Other Branch"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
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
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Products</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage electronics appliances, pricing, stock levels and SKUs across branches
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAddProductModalOpen(true)}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            + Add Product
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

      {/* 4 Multi-Filters + Search Bar */}
      <Card className="p-3.5 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Category
            </label>
            <Select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Categories' },
                { value: 'air conditioner', label: 'Air Conditioner' },
                { value: 'refrigerator', label: 'Refrigerator' },
                { value: 'washing machine', label: 'Washing Machine' },
                { value: 'television', label: 'Television' },
                { value: 'microwave', label: 'Microwave' },
                { value: 'air cooler', label: 'Air Cooler' },
                { value: 'stabilizer', label: 'Stabilizer' },
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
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
                { value: 'sony', label: 'Sony' },
                { value: 'ifb', label: 'IFB' },
                { value: 'crompton', label: 'Crompton' },
                { value: 'v-guard', label: 'V-Guard' },
                { value: 'daikin', label: 'Daikin' },
                { value: 'voltas', label: 'Voltas' },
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
            placeholder="Search product name, brand, model or SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
          />
        </div>
      </Card>

      {/* Product Data Table */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-800">Inventory Catalog</span>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-50 text-brand-700 border border-blue-200/60 rounded-full">
              {filteredProducts.length} Items
            </span>
          </div>

          {(categoryFilter !== 'all' || brandFilter !== 'all' || statusFilter !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('all');
                setBrandFilter('all');
                setStatusFilter('all');
                setSearchQuery('');
              }}
              className="text-xs text-brand-600 hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Reset Filters
            </button>
          )}
        </div>

        <DataTable
          columns={columns}
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          pageSize={5}
          compact={true}
          showPagination={true}
        />
      </Card>
    </div>
  );
};
