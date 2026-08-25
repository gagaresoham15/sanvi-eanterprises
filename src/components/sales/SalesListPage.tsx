import React, { useState, useMemo } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { DatePicker } from '../ui/DatePicker';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/cn';
import type { SaleInvoice } from '../../types';
import {
  Plus,
  Download,
  Eye,
  CreditCard,
  Printer,
  Edit,
  RefreshCw
} from 'lucide-react';

export const SalesListPage: React.FC = () => {
  const {
    invoices,
    customers,
    selectedBranch,
    setSelectedBranch,
    dateRange,
    setDateRange,
    navigateToInvoice,
    navigateToCreateSale,
    setSelectedPayment,
    payments,
  } = useApp();

  const { showToast } = useToast();

  // Filters State
  const [customerFilter, setCustomerFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [methodFilter, setMethodFilter] = useState<string>('all');

  const filteredInvoices = useMemo(() => {
    return invoices.filter((inv) => {
      // Branch filter
      if (selectedBranch !== 'all' && inv.branch !== selectedBranch) {
        return false;
      }
      // Customer filter
      if (customerFilter !== 'all' && inv.customerId !== customerFilter && inv.customerName !== customerFilter) {
        return false;
      }
      // Status filter
      if (statusFilter !== 'all' && inv.paymentStatus.toLowerCase() !== statusFilter.toLowerCase()) {
        return false;
      }
      // Method filter
      if (methodFilter !== 'all' && inv.paymentMethod.toLowerCase() !== methodFilter.toLowerCase()) {
        return false;
      }
      return true;
    });
  }, [invoices, selectedBranch, customerFilter, statusFilter, methodFilter]);

  const handleExport = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Invoice Number,Date,Customer,Branch,Items,Total,Paid,Pending,Status,Payment Method\r\n';
    filteredInvoices.forEach((inv) => {
      csvContent += `"${inv.invoiceNumber}","${inv.date}","${inv.customerName}","${inv.branchName}",${inv.itemsCount},${inv.grandTotal},${inv.paidAmount},${inv.pendingAmount},"${inv.paymentStatus}","${inv.paymentMethod}"\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ElectroHub_Sales_Report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Sales Report Exported', 'Sales CSV data report has been downloaded.', 'success');
  };

  const handlePrint = (invoice: SaleInvoice) => {
    navigateToInvoice(invoice);
    setTimeout(() => {
      window.print();
    }, 400);
  };

  const handlePayment = (invoice: SaleInvoice) => {
    const existing = payments.find((p) => p.invoiceNumber === invoice.invoiceNumber);
    if (existing) {
      setSelectedPayment(existing);
    } else {
      setSelectedPayment({
        id: `pay-${invoice.id}`,
        customerName: invoice.customerName,
        customerPhone: invoice.customerMobile,
        invoiceNumber: invoice.invoiceNumber,
        totalAmount: invoice.grandTotal,
        paidAmount: invoice.paidAmount,
        pendingAmount: invoice.pendingAmount,
        dueDate: invoice.date,
        status: invoice.paymentStatus === 'Paid' ? 'Partially Paid' : 'Pending',
        branch: invoice.branch,
      });
    }
  };

  const columns: Column<SaleInvoice>[] = [
    {
      key: 'invoiceNumber',
      header: 'Invoice No.',
      sortable: true,
      width: '12%',
      render: (item) => (
        <button
          type="button"
          onClick={() => navigateToInvoice(item)}
          className="font-bold text-brand-600 hover:text-brand-800 hover:underline transition-colors text-xs"
        >
          {item.invoiceNumber}
        </button>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      sortable: true,
      width: '11%',
      render: (item) => (
        <span className="text-slate-600 text-xs whitespace-nowrap">{item.date}</span>
      ),
    },
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      width: '16%',
      render: (item) => (
        <div>
          <span className="font-bold text-slate-800 text-xs sm:text-[13px] block">{item.customerName}</span>
          <span className="text-[10px] text-slate-400 font-normal">{item.customerMobile}</span>
        </div>
      ),
    },
    {
      key: 'branch',
      header: 'Branch',
      sortable: true,
      width: '11%',
      render: (item) => (
        <span className="text-slate-600 text-xs font-medium whitespace-nowrap">
          {item.branch === 'branch-1' ? 'Branch 1' : 'Branch 2'}
        </span>
      ),
    },
    {
      key: 'itemsCount',
      header: 'Items',
      sortable: true,
      align: 'center',
      width: '7%',
      render: (item) => (
        <span className="font-medium text-slate-700 text-xs bg-slate-100 px-2 py-0.5 rounded-full">
          {item.itemsCount || item.items.length}
        </span>
      ),
    },
    {
      key: 'grandTotal',
      header: 'Total',
      sortable: true,
      align: 'right',
      width: '11%',
      render: (item) => (
        <span className="font-bold text-slate-800 text-xs sm:text-[13px] tabular-nums">
          {formatCurrency(item.grandTotal)}
        </span>
      ),
    },
    {
      key: 'paidAmount',
      header: 'Paid',
      sortable: true,
      align: 'right',
      width: '10%',
      render: (item) => (
        <span className="font-semibold text-emerald-600 text-xs tabular-nums">
          {formatCurrency(item.paidAmount)}
        </span>
      ),
    },
    {
      key: 'pendingAmount',
      header: 'Pending',
      sortable: true,
      align: 'right',
      width: '11%',
      render: (item) => (
        <span
          className={`font-bold text-xs tabular-nums ${
            item.pendingAmount > 0 ? 'text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded' : 'text-slate-400'
          }`}
        >
          {formatCurrency(item.pendingAmount)}
        </span>
      ),
    },
    {
      key: 'paymentStatus',
      header: 'Status',
      sortable: true,
      width: '9%',
      render: (item) => <StatusBadge status={item.paymentStatus} size="sm" />,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'center',
      width: '12%',
      render: (item) => (
        <div className="flex items-center justify-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => navigateToInvoice(item)}
            className="p-1 text-slate-400 hover:text-brand-600 hover:bg-blue-50 rounded transition-colors"
            title="View Invoice"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => navigateToInvoice(item)}
            className="p-1 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded transition-colors"
            title="Edit / Invoice Details"
          >
            <Edit className="w-3.5 h-3.5" />
          </button>
          {item.pendingAmount > 0 && (
            <button
              type="button"
              onClick={() => handlePayment(item)}
              className="p-1 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded transition-colors"
              title="Record Payment"
            >
              <CreditCard className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => handlePrint(item)}
            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded transition-colors"
            title="Print Invoice"
          >
            <Printer className="w-3.5 h-3.5" />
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
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Sales List</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage point-of-sale invoices, customer billings, and payment settlements
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            Export
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigateToCreateSale()}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            New Sale
          </Button>
        </div>
      </div>

      {/* Multi-Parameter Filters Toolbar */}
      <Card className="p-3.5 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Date Range
            </label>
            <DatePicker value={dateRange} onChange={setDateRange} className="w-full justify-between" />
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
                { value: 'branch-1', label: 'Branch 1 - Mumbai Main' },
                { value: 'branch-2', label: 'Branch 2 - Pune East' },
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Customer
            </label>
            <Select
              value={customerFilter}
              onChange={(e) => setCustomerFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Customers' },
                ...customers.map((c) => ({ value: c.id, label: c.name })),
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
                { value: 'unpaid', label: 'Unpaid' },
              ]}
            />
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
                { value: 'cash', label: 'Cash' },
                { value: 'upi', label: 'UPI' },
                { value: 'card', label: 'Card' },
                { value: 'bank', label: 'Bank Transfer' },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Sales Invoices Data Table */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-800">Invoices Directory</span>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-50 text-brand-700 border border-blue-200/60 rounded-full">
              {filteredInvoices.length} Invoices
            </span>
          </div>
          {(customerFilter !== 'all' || statusFilter !== 'all' || methodFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setCustomerFilter('all');
                setStatusFilter('all');
                setMethodFilter('all');
              }}
              className="text-xs text-brand-600 hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Reset Filters
            </button>
          )}
        </div>

        <DataTable
          columns={columns}
          data={filteredInvoices}
          keyExtractor={(item) => item.id}
          pageSize={5}
          compact={true}
          showPagination={true}
          onRowClick={(item) => navigateToInvoice(item)}
        />
      </Card>
    </div>
  );
};
