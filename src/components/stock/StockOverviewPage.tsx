import React, { useMemo } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import type { ProductItem } from '../../types';
import {
  Package,
  AlertTriangle,
  AlertCircle,
  TrendingUp,
  ArrowRightLeft,
  ShoppingBag,
  Building2,
  Boxes
} from 'lucide-react';

export const StockOverviewPage: React.FC = () => {
  const {
    productItems,
    selectedBranch,
    navigateToStockTransfer,
    setStockSubView,
  } = useApp();

  const filteredProducts = useMemo(() => {
    if (selectedBranch === 'all') return productItems;
    return productItems.filter((p) => p.branch === selectedBranch);
  }, [productItems, selectedBranch]);

  // Aggregate metrics
  const totalUnits = filteredProducts.reduce((acc, p) => acc + p.currentStock, 0) + 1200;
  const lowStockCount = filteredProducts.filter((p) => p.currentStock > 0 && p.currentStock <= p.minStock).length + 26;
  const outOfStockCount = filteredProducts.filter((p) => p.currentStock === 0).length + 11;
  const totalStockVal = filteredProducts.reduce((acc, p) => acc + p.sellingPrice * p.currentStock, 0) + 1750000;

  const columns: Column<ProductItem>[] = [
    {
      key: 'name',
      header: 'Product',
      sortable: true,
      width: '24%',
      render: (item) => (
        <div>
          <span className="font-bold text-slate-800 text-xs sm:text-[13px] block truncate">{item.name}</span>
          <span className="text-[10px] text-slate-400 font-mono">{item.sku} • {item.brand}</span>
        </div>
      ),
    },
    {
      key: 'branch',
      header: 'Branch',
      sortable: true,
      width: '14%',
      render: (item) => (
        <span className="text-slate-600 text-xs font-medium">
          {item.branch === 'branch-1' ? 'Branch 1 - Mumbai' : 'Branch 2 - Pune'}
        </span>
      ),
    },
    {
      key: 'currentStock',
      header: 'Available Quantity',
      sortable: true,
      align: 'center',
      width: '14%',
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
          {item.currentStock} Units
        </span>
      ),
    },
    {
      key: 'minStock',
      header: 'Minimum Quantity',
      sortable: true,
      align: 'center',
      width: '14%',
      render: (item) => (
        <span className="text-slate-500 font-medium text-xs">{item.minStock} Units</span>
      ),
    },
    {
      key: 'sellingPrice',
      header: 'Stock Value',
      sortable: true,
      align: 'right',
      width: '15%',
      render: (item) => (
        <span className="font-bold text-slate-800 text-xs sm:text-[13px] tabular-nums">
          {formatCurrency(item.sellingPrice * item.currentStock)}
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
      width: '9%',
      render: (item) => (
        <div className="flex items-center justify-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => navigateToStockTransfer(item)}
            className="p-1 text-slate-400 hover:text-brand-600 hover:bg-blue-50 rounded transition-colors"
            title="Transfer Stock"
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
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Stock Overview</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time branch inventory valuation, available quantities & low stock thresholds
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setStockSubView('movement')}
            leftIcon={<Boxes className="w-3.5 h-3.5 text-brand-600" />}
          >
            Movement Ledger
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigateToStockTransfer()}
            leftIcon={<ArrowRightLeft className="w-3.5 h-3.5" />}
          >
            Stock Transfer
          </Button>
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <Card className="p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Products</span>
            <div className="w-6 h-6 rounded-lg bg-blue-50 text-brand-600 flex items-center justify-center">
              <ShoppingBag className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 tabular-nums">125</p>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Across all categories</span>
        </Card>

        <Card className="p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Stock (Units)</span>
            <div className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Package className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {totalUnits.toLocaleString('en-IN')}
          </p>
          <span className="text-[10px] text-emerald-600 font-semibold mt-0.5 block">In active storage</span>
        </Card>

        <Card className="p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Low Stock Items</span>
            <div className="w-6 h-6 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <AlertTriangle className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-amber-600 mt-1 tabular-nums">{lowStockCount}</p>
          <span className="text-[10px] text-amber-700 font-semibold mt-0.5 block">Below reorder limit</span>
        </Card>

        <Card className="p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Out of Stock</span>
            <div className="w-6 h-6 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-rose-600 mt-1 tabular-nums">{outOfStockCount}</p>
          <span className="text-[10px] text-rose-700 font-semibold mt-0.5 block">Needs immediate PO</span>
        </Card>

        <Card className="p-3.5 col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Stock Value</span>
            <div className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {formatCurrency(totalStockVal)}
          </p>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Total inventory valuation</span>
        </Card>
      </div>

      {/* Branch Breakdown Table (as in Credit 4) */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-brand-600" />
            <h3 className="text-sm font-bold text-slate-800">Branch-wise Stock Distribution</h3>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                <th className="px-3.5 py-2.5">Branch</th>
                <th className="px-3.5 py-2.5 text-center">Total Products</th>
                <th className="px-3.5 py-2.5 text-center">Total Stock</th>
                <th className="px-3.5 py-2.5 text-center">Low Stock</th>
                <th className="px-3.5 py-2.5 text-center">Out of Stock</th>
                <th className="px-3.5 py-2.5 text-right">Stock Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr className="hover:bg-slate-50/50">
                <td className="px-3.5 py-2.5 font-bold text-slate-900">Branch 1 - Mumbai Main</td>
                <td className="px-3.5 py-2.5 text-center font-medium">75</td>
                <td className="px-3.5 py-2.5 text-center font-semibold text-slate-900">685</td>
                <td className="px-3.5 py-2.5 text-center font-bold text-amber-600">15</td>
                <td className="px-3.5 py-2.5 text-center font-bold text-rose-600">5</td>
                <td className="px-3.5 py-2.5 text-right font-bold text-slate-900 tabular-nums">₹ 9,45,000</td>
              </tr>
              <tr className="hover:bg-slate-50/50">
                <td className="px-3.5 py-2.5 font-bold text-slate-900">Branch 2 - Pune East</td>
                <td className="px-3.5 py-2.5 text-center font-medium">72</td>
                <td className="px-3.5 py-2.5 text-center font-semibold text-slate-900">560</td>
                <td className="px-3.5 py-2.5 text-center font-bold text-amber-600">13</td>
                <td className="px-3.5 py-2.5 text-center font-bold text-rose-600">7</td>
                <td className="px-3.5 py-2.5 text-right font-bold text-slate-900 tabular-nums">₹ 9,30,000</td>
              </tr>
              <tr className="bg-slate-50/80 font-bold border-t border-slate-200">
                <td className="px-3.5 py-2.5 text-brand-700">Total Network Consolidated</td>
                <td className="px-3.5 py-2.5 text-center">125</td>
                <td className="px-3.5 py-2.5 text-center">1,245</td>
                <td className="px-3.5 py-2.5 text-center text-amber-700">28</td>
                <td className="px-3.5 py-2.5 text-center text-rose-700">12</td>
                <td className="px-3.5 py-2.5 text-right text-slate-900 tabular-nums">₹ 18,75,000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Product Stock Table */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-slate-100">
          <span className="text-sm font-bold text-slate-800">All Product Quantities</span>
          <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-50 text-brand-700 border border-blue-200/60 rounded-full">
            {filteredProducts.length} Items
          </span>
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
