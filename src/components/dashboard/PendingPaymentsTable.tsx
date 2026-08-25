import React from 'react';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { StatusBadge } from '../ui/StatusBadge';
import { Button } from '../ui/Button';
import type { PendingPayment } from '../../types';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import { Eye, CreditCard, Calendar, FileText } from 'lucide-react';

export const PendingPaymentsTable: React.FC = () => {
  const { payments, selectedBranch, setSelectedPayment } = useApp();

  const filteredData = React.useMemo(() => {
    if (selectedBranch === 'all') return payments;
    return payments.filter((p) => p.branch === selectedBranch);
  }, [payments, selectedBranch]);

  const totalPendingSum = filteredData.reduce((acc, curr) => acc + curr.pendingAmount, 0);

  const columns: Column<PendingPayment>[] = [
    {
      key: 'customerName',
      header: 'Customer Details',
      sortable: true,
      width: '24%',
      render: (item) => (
        <div>
          <div className="font-bold text-slate-800 text-xs sm:text-[13px] leading-snug">{item.customerName}</div>
          <div className="text-[11px] text-slate-400 font-normal flex items-center gap-1.5 leading-none mt-0.5">
            {item.customerPhone && <span>{item.customerPhone}</span>}
            {item.customerEmail && <span className="text-slate-300">•</span>}
            {item.customerEmail && <span className="hidden md:inline">{item.customerEmail}</span>}
          </div>
        </div>
      ),
    },
    {
      key: 'invoiceNumber',
      header: 'Invoice #',
      sortable: true,
      width: '13%',
      render: (item) => (
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-brand-600 bg-blue-50/80 px-2 py-0.5 rounded text-xs border border-blue-100/60 leading-none">
            {item.invoiceNumber}
          </span>
        </div>
      ),
    },
    {
      key: 'totalAmount',
      header: 'Total Amount',
      sortable: true,
      align: 'right',
      width: '12%',
      render: (item) => (
        <span className="font-semibold text-slate-700 tabular-nums">{formatCurrency(item.totalAmount)}</span>
      ),
    },
    {
      key: 'paidAmount',
      header: 'Paid Amount',
      sortable: true,
      align: 'right',
      width: '12%',
      render: (item) => (
        <span className="font-medium text-emerald-600 bg-emerald-50/70 px-1.5 py-0.5 rounded tabular-nums">
          {formatCurrency(item.paidAmount)}
        </span>
      ),
    },
    {
      key: 'pendingAmount',
      header: 'Pending Balance',
      sortable: true,
      align: 'right',
      width: '14%',
      render: (item) => (
        <span className="font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded text-xs sm:text-[13px] tabular-nums">
          {formatCurrency(item.pendingAmount)}
        </span>
      ),
    },
    {
      key: 'dueDate',
      header: 'Due Date',
      sortable: true,
      width: '12%',
      render: (item) => (
        <div className="flex items-center gap-1 text-slate-600 font-medium text-xs whitespace-nowrap">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          <span>{item.dueDate}</span>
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
      width: '12%',
      render: (item) => (
        <div className="flex items-center justify-center gap-1.5" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => setSelectedPayment(item)}
            className="p-1 text-slate-400 hover:text-brand-600 hover:bg-blue-50 rounded transition-colors"
            title="View Invoice & Details"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          <Button
            size="sm"
            variant="outline"
            className="h-6.5 text-[11px] px-2 py-0 border-brand-200 text-brand-700 hover:bg-brand-50 hover:border-brand-300 font-semibold"
            leftIcon={<CreditCard className="w-3 h-3" />}
            onClick={() => setSelectedPayment(item)}
          >
            Payment
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Card className="flex flex-col p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-2.5 border-b border-slate-100 gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-brand-600 flex items-center justify-center flex-shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <CardTitle className="text-sm sm:text-base">Pending Payments & Invoices</CardTitle>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200/60 rounded-full">
                {filteredData.length} Unsettled
              </span>
            </div>
            <CardDescription className="text-[11px]">
              Outstanding customer receivables and invoice collection queues
            </CardDescription>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200/80 text-xs self-start sm:self-auto">
          <span className="text-slate-500 font-medium text-[11px]">Total Receivables:</span>
          <span className="font-bold text-rose-600 text-xs sm:text-sm">{formatCurrency(totalPendingSum)}</span>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredData}
        keyExtractor={(item) => item.id}
        pageSize={5}
        compact={true}
        showPagination={true}
        onRowClick={(item) => setSelectedPayment(item)}
      />
    </Card>
  );
};
