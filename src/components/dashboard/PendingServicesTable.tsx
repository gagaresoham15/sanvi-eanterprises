import React from 'react';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { StatusBadge } from '../ui/StatusBadge';
import { Button } from '../ui/Button';
import type { PendingService } from '../../types';
import { useApp } from '../../context/AppContext';
import { Eye, Wrench, HardHat, Calendar } from 'lucide-react';

export const PendingServicesTable: React.FC = () => {
  const { services, selectedBranch, setSelectedService } = useApp();

  const filteredData = React.useMemo(() => {
    if (selectedBranch === 'all') return services;
    return services.filter((s) => s.branch === selectedBranch);
  }, [services, selectedBranch]);

  const columns: Column<PendingService>[] = [
    {
      key: 'id',
      header: 'Service ID',
      sortable: true,
      width: '11%',
      render: (item) => (
        <span className="font-bold text-brand-600 bg-blue-50/80 px-2 py-0.5 rounded text-xs border border-blue-100/60 leading-none inline-block">
          {item.id}
        </span>
      ),
    },
    {
      key: 'customerName',
      header: 'Customer Details',
      sortable: true,
      width: '20%',
      render: (item) => (
        <div>
          <div className="font-bold text-slate-800 text-xs sm:text-[13px] leading-snug">{item.customerName}</div>
          <div className="text-[11px] text-slate-400 font-normal leading-none mt-0.5">{item.customerPhone}</div>
        </div>
      ),
    },
    {
      key: 'appliance',
      header: 'Appliance & Reported Issue',
      sortable: true,
      width: '28%',
      render: (item) => (
        <div className="py-0.5">
          <div className="flex items-center gap-1.5 leading-none">
            <span className="font-semibold text-slate-800 text-xs bg-slate-100 px-1.5 py-0.5 rounded leading-none">
              {item.appliance}
            </span>
            <span className="text-xs text-slate-600 font-medium truncate">
              {item.modelInfo || item.appliance}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5 leading-snug">{item.issueDescription}</p>
        </div>
      ),
    },
    {
      key: 'technician',
      header: 'Assigned Tech',
      sortable: true,
      width: '15%',
      render: (item) => (
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
            <HardHat className="w-3 h-3 text-brand-600" />
          </div>
          <span className="text-slate-800 font-medium text-xs whitespace-nowrap">
            {item.technician}
          </span>
        </div>
      ),
    },
    {
      key: 'requestDate',
      header: 'Date',
      sortable: true,
      width: '10%',
      render: (item) => (
        <div className="flex items-center gap-1 text-slate-600 font-medium text-xs whitespace-nowrap">
          <Calendar className="w-3 h-3 text-slate-400" />
          <span>{item.requestDate}</span>
        </div>
      ),
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      width: '9%',
      render: (item) => <StatusBadge status={item.priority} size="sm" />,
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      width: '10%',
      render: (item) => <StatusBadge status={item.status} size="sm" />,
    },
    {
      key: 'action',
      header: 'Action',
      align: 'center',
      width: '11%',
      render: (item) => (
        <div className="flex items-center justify-center gap-1.5" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => setSelectedService(item)}
            className="p-1 text-slate-400 hover:text-brand-600 hover:bg-blue-50 rounded transition-colors"
            title="View Details"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          <Button
            size="sm"
            variant="outline"
            className="h-6.5 text-[11px] px-2 py-0 border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold"
            leftIcon={<Wrench className="w-3 h-3 text-brand-600" />}
            onClick={() => setSelectedService(item)}
          >
            Manage
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Card className="flex flex-col p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-2.5 border-b border-slate-100 gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center flex-shrink-0">
            <Wrench className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <CardTitle className="text-sm sm:text-base">Active & Pending Services</CardTitle>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-cyan-50 text-cyan-700 border border-cyan-200/60 rounded-full">
                {filteredData.length} Active Jobs
              </span>
            </div>
            <CardDescription className="text-[11px]">
              Live air conditioner, refrigerator, and appliance repair queues and technician schedules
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
        onRowClick={(item) => setSelectedService(item)}
      />
    </Card>
  );
};
