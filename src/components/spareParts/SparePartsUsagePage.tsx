import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import type { SparePartUsageRecord } from '../../types';
import {
  ArrowLeft,
  Wrench,
} from 'lucide-react';

export const SparePartsUsagePage: React.FC = () => {
  const {
    sparePartsUsage,
    setSparePartsSubView,
    navigateToServiceDetails,
  } = useApp();

  const columns: Column<SparePartUsageRecord>[] = [
    {
      key: 'serviceId',
      header: 'Service ID',
      sortable: true,
      width: '16%',
      render: (item) => (
        <button
          type="button"
          onClick={() => navigateToServiceDetails(item.serviceId)}
          className="font-bold text-brand-600 hover:text-brand-800 hover:underline text-xs"
        >
          {item.serviceId}
        </button>
      ),
    },
    {
      key: 'technician',
      header: 'Technician',
      sortable: true,
      width: '20%',
      render: (item) => (
        <span className="font-semibold text-slate-800 text-xs">{item.technician}</span>
      ),
    },
    {
      key: 'partName',
      header: 'Part Consumed',
      sortable: true,
      width: '28%',
      render: (item) => (
        <div className="flex items-center gap-2">
          <Wrench className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
          <span className="font-bold text-slate-800 text-xs truncate">{item.partName}</span>
        </div>
      ),
    },
    {
      key: 'quantity',
      header: 'Quantity',
      sortable: true,
      align: 'center',
      width: '12%',
      render: (item) => (
        <span className="font-bold text-slate-900 text-xs bg-slate-100 px-2 py-0.5 rounded">
          {item.quantity} Units
        </span>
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
      key: 'cost',
      header: 'Total Cost',
      sortable: true,
      align: 'right',
      width: '12%',
      render: (item) => (
        <span className="font-bold text-slate-900 text-xs sm:text-[13px] tabular-nums">
          {formatCurrency(item.cost)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSparePartsSubView('list')}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            title="Back to Spare Parts Catalog"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Spare Parts Usage Log</h2>
            <p className="text-xs text-slate-500">History of replacement components consumed during technician repairs</p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setSparePartsSubView('list')}
        >
          Back to Catalog
        </Button>
      </div>

      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-slate-100">
          <span className="text-sm font-bold text-slate-800">Technician Material Dispatches</span>
          <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/60 rounded-full">
            {sparePartsUsage.length} Records
          </span>
        </div>

        <DataTable
          columns={columns}
          data={sparePartsUsage}
          keyExtractor={(item) => item.id}
          pageSize={5}
          compact={true}
          showPagination={true}
        />
      </Card>
    </div>
  );
};
