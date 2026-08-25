import React from 'react';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { StatusBadge } from '../ui/StatusBadge';
import { Button } from '../ui/Button';
import type { LowStockItem } from '../../types';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import { Eye, Package, Truck, AlertTriangle, Building2 } from 'lucide-react';

export const LowStockTable: React.FC = () => {
  const { stockItems, selectedBranch, setSelectedStockItem } = useApp();

  const filteredData = React.useMemo(() => {
    if (selectedBranch === 'all') return stockItems;
    return stockItems.filter((item) => item.branchId === selectedBranch);
  }, [stockItems, selectedBranch]);

  const columns: Column<LowStockItem>[] = [
    {
      key: 'productName',
      header: 'Product Details',
      sortable: true,
      width: '26%',
      render: (item) => (
        <div>
          <div className="font-bold text-slate-800 text-xs sm:text-[13px] leading-snug">{item.productName}</div>
          <div className="text-[11px] text-slate-400 font-normal flex items-center gap-1.5 mt-0.5 leading-none">
            <span className="bg-slate-100 px-1.5 py-0.2 rounded text-[10px] text-slate-600 font-medium">
              {item.category}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'branchName',
      header: 'Branch Hub',
      sortable: true,
      width: '14%',
      render: (item) => (
        <div className="flex items-center gap-1 text-xs text-slate-700 font-medium">
          <Building2 className="w-3.5 h-3.5 text-slate-400" />
          <span>{item.branchName}</span>
        </div>
      ),
    },
    {
      key: 'currentStock',
      header: 'Stock Level & Buffer',
      sortable: true,
      align: 'center',
      width: '18%',
      render: (item) => {
        const percent = Math.min(100, Math.round((item.currentStock / item.minStock) * 100));
        const isCritical = item.currentStock === 0;
        const isLow = item.currentStock <= item.minStock;

        return (
          <div className="flex flex-col items-center gap-0.5 min-w-[100px]">
            <div className="flex items-center justify-between w-full text-xs px-0.5">
              <span
                className={`font-bold ${
                  isCritical ? 'text-rose-600' : isLow ? 'text-amber-600' : 'text-slate-800'
                }`}
              >
                {item.currentStock} {item.unit}
              </span>
              <span className="text-[10px] text-slate-400">Min: {item.minStock}</span>
            </div>
            {/* Visual Progress Bar */}
            <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  isCritical ? 'bg-rose-500 w-full' : isLow ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.max(6, percent)}%` }}
              />
            </div>
          </div>
        );
      },
    },
    {
      key: 'unitPrice',
      header: 'Est. Unit Price',
      sortable: true,
      align: 'right',
      width: '12%',
      render: (item) => (
        <span className="font-semibold text-slate-700 tabular-nums">{formatCurrency(item.unitPrice)}</span>
      ),
    },
    {
      key: 'supplier',
      header: 'Supplier / Vendor',
      sortable: true,
      width: '16%',
      render: (item) => (
        <div className="flex items-center gap-1.5 text-xs text-slate-600">
          <Truck className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
          <span className="font-medium truncate">{item.supplier}</span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      width: '11%',
      render: (item) => <StatusBadge status={item.status} size="sm" />,
    },
    {
      key: 'action',
      header: 'Actions',
      align: 'center',
      width: '11%',
      render: (item) => (
        <div className="flex items-center justify-center gap-1.5" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => setSelectedStockItem(item)}
            className="p-1 text-slate-400 hover:text-brand-600 hover:bg-blue-50 rounded transition-colors"
            title="View Stock Details"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          <Button
            size="sm"
            variant="outline"
            className="h-6.5 text-[11px] px-2 py-0 border-amber-200 text-amber-800 bg-amber-50/40 hover:bg-amber-100/70 font-semibold"
            leftIcon={<Package className="w-3 h-3 text-amber-600" />}
            onClick={() => setSelectedStockItem(item)}
          >
            Reorder
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Card className="flex flex-col p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-2.5 border-b border-slate-100 gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <CardTitle className="text-sm sm:text-base">Low Stock Alerts & Inventory</CardTitle>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200/60 rounded-full">
                {filteredData.filter((i) => i.status !== 'In Stock').length} Critical Items
              </span>
            </div>
            <CardDescription className="text-[11px]">
              Inventory items reaching minimum buffer thresholds and requiring purchase reorders
            </CardDescription>
          </div>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredData}
        keyExtractor={(item) => item.id}
        pageSize={5}
        compact={true}
        showPagination={true}
        onRowClick={(item) => setSelectedStockItem(item)}
      />
    </Card>
  );
};
