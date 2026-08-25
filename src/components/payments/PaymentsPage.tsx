import React, { useState, useMemo } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { DatePicker } from '../ui/DatePicker';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import type { PaymentTransaction } from '../../types';
import {
  Plus,
  Download,
  RefreshCw,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';

export const PaymentsPage: React.FC = () => {
  const {
    paymentTransactions,
    paymentsSubView,
    setPaymentsSubView,
    selectedBranch,
    setSelectedBranch,
    dateRange,
    setDateRange,
    setIsRecordPaymentModalOpen,
    navigateToInvoice,
    navigateToServiceDetails,
  } = useApp();

  const [methodFilter, setMethodFilter] = useState('all');

  const filteredTransactions = useMemo(() => {
    return paymentTransactions.filter((p) => {
      if (selectedBranch !== 'all' && p.branch !== selectedBranch) return false;
      if (methodFilter !== 'all' && p.method.toLowerCase() !== methodFilter.toLowerCase()) return false;

      if (paymentsSubView === 'customer' && p.partyType !== 'Customer') return false;
      if (paymentsSubView === 'supplier' && p.partyType !== 'Supplier') return false;
      if (paymentsSubView === 'service' && p.partyType !== 'Service') return false;

      return true;
    });
  }, [paymentTransactions, paymentsSubView, selectedBranch, methodFilter]);

  const totalAmount = useMemo(() => {
    return filteredTransactions.reduce((acc, it) => acc + it.amount, 0);
  }, [filteredTransactions]);

  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Payment ID,Date,Type,Party Name,Reference,Amount,Method,Status,Branch,Notes\r\n';
    filteredTransactions.forEach((p) => {
      csvContent += `"${p.id}","${p.date}","${p.partyType}","${p.partyName}","${p.reference}",${p.amount},"${p.method}","${p.status}","${p.branchName}","${p.notes || ''}"\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ElectroHub_Payments_${paymentsSubView}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getMethodBadge = (m: PaymentTransaction['method']) => {
    switch (m) {
      case 'UPI':
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200">UPI</span>;
      case 'Cash':
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Cash</span>;
      case 'Card':
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-blue-50 text-brand-700 border border-blue-200">Card</span>;
      case 'Bank':
      case 'Bank Transfer':
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-cyan-50 text-cyan-700 border border-cyan-200">Bank</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-700">{m}</span>;
    }
  };

  const getStatusBadge = (s: PaymentTransaction['status']) => {
    switch (s) {
      case 'Received':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <TrendingUp className="w-3 h-3" /> Received
          </span>
        );
      case 'Paid':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-cyan-50 text-cyan-700 border border-cyan-200">
            <TrendingDown className="w-3 h-3" /> Paid
          </span>
        );
      case 'Pending':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
            Pending
          </span>
        );
    }
  };

  const columns: Column<PaymentTransaction>[] = [
    {
      key: 'id',
      header: 'Payment ID',
      sortable: true,
      width: '13%',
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
      key: 'partyName',
      header: paymentsSubView === 'supplier' ? 'Supplier' : 'Customer / Client',
      sortable: true,
      width: '20%',
      render: (item) => (
        <span className="font-bold text-slate-800 text-xs block truncate">{item.partyName}</span>
      ),
    },
    {
      key: 'reference',
      header: 'Invoice / Service',
      sortable: true,
      width: '15%',
      render: (item) => (
        <button
          type="button"
          onClick={() => {
            if (item.reference.startsWith('INV')) {
              navigateToInvoice(item.reference);
            } else if (item.reference.startsWith('SRV')) {
              navigateToServiceDetails(item.reference);
            }
          }}
          className="font-mono text-xs font-bold text-brand-600 hover:underline bg-slate-100 px-2 py-0.5 rounded"
        >
          {item.reference}
        </button>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      sortable: true,
      align: 'right',
      width: '14%',
      render: (item) => (
        <span className="font-bold text-slate-900 text-xs sm:text-[13px] tabular-nums">
          {formatCurrency(item.amount)}
        </span>
      ),
    },
    {
      key: 'method',
      header: 'Method',
      sortable: true,
      width: '12%',
      render: (item) => getMethodBadge(item.method),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      width: '14%',
      render: (item) => getStatusBadge(item.status),
    },
  ];

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Payments</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time reconciliation of customer sales receipts, vendor payouts & repair charges
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsRecordPaymentModalOpen(true)}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            + Record Payment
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

      {/* 3 Interactive Tabs */}
      <div className="flex border-b border-slate-200 bg-white px-4 pt-3 rounded-xl shadow-card">
        {[
          { key: 'customer', label: 'Customer Payments' },
          { key: 'supplier', label: 'Supplier Payments' },
          { key: 'service', label: 'Service Payments' },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setPaymentsSubView(t.key as any)}
            className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
              paymentsSubView === t.key
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Filter Toolbar */}
      <Card className="p-3.5 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Date Range
            </label>
            <DatePicker value={dateRange} onChange={setDateRange} className="w-full text-xs" />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Payment Method
            </label>
            <Select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Methods' },
                { value: 'upi', label: 'UPI / Online' },
                { value: 'cash', label: 'Cash' },
                { value: 'card', label: 'Card' },
                { value: 'bank transfer', label: 'Bank Transfer' },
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
        </div>
      </Card>

      {/* Transactions Data Table */}
      <Card className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-2.5 border-b border-slate-100 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-800">
              {paymentsSubView === 'customer' ? 'Customer Sales Collections' : paymentsSubView === 'supplier' ? 'Supplier Vendor Settlements' : 'Service Repair Receipts'}
            </span>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-50 text-brand-700 border border-blue-200/60 rounded-full">
              {filteredTransactions.length} Transactions
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500">
              Total Volume:{' '}
              <strong className="text-slate-900 font-bold tabular-nums">
                {formatCurrency(totalAmount)}
              </strong>
            </span>

            {methodFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setMethodFilter('all')}
                className="text-xs text-brand-600 hover:underline flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>
        </div>

        <DataTable
          columns={columns}
          data={filteredTransactions}
          keyExtractor={(item) => item.id}
          pageSize={5}
          compact={true}
          showPagination={true}
        />
      </Card>
    </div>
  );
};
