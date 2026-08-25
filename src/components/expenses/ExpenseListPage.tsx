import React, { useState, useMemo } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { DatePicker } from '../ui/DatePicker';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import type { ExpenseRecord } from '../../types';
import {
  Plus,
  Download,
  RefreshCw,
} from 'lucide-react';

export const ExpenseListPage: React.FC = () => {
  const {
    expenses,
    selectedBranch,
    setSelectedBranch,
    dateRange,
    setDateRange,
    setIsAddExpenseModalOpen,
  } = useApp();

  const [categoryFilter, setCategoryFilter] = useState('all');
  const [userFilter, setUserFilter] = useState('all');

  const filteredExpenses = useMemo(() => {
    return expenses.filter((e) => {
      if (selectedBranch !== 'all' && e.branch !== selectedBranch) return false;
      if (categoryFilter !== 'all' && e.category.toLowerCase() !== categoryFilter.toLowerCase()) return false;
      if (userFilter !== 'all' && e.addedBy.toLowerCase() !== userFilter.toLowerCase()) return false;
      return true;
    });
  }, [expenses, selectedBranch, categoryFilter, userFilter]);

  const totalExpenseAmount = useMemo(() => {
    return filteredExpenses.reduce((acc, it) => acc + it.amount, 0);
  }, [filteredExpenses]);

  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Expense ID,Date,Category,Description,Branch,Amount,Added By,Payment Method\r\n';
    filteredExpenses.forEach((e) => {
      csvContent += `"${e.id}","${e.date}","${e.category}","${e.description}","${e.branchName}",${e.amount},"${e.addedBy}","${e.paymentMethod}"\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'ElectroHub_Expenses.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getCategoryBadge = (cat: ExpenseRecord['category']) => {
    switch (cat) {
      case 'Salary':
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-blue-50 text-brand-700 border border-blue-200/60">Salary</span>;
      case 'Rent':
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200/60">Rent</span>;
      case 'Electricity':
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200/60">Electricity</span>;
      case 'Transport':
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-cyan-50 text-cyan-700 border border-cyan-200/60">Transport</span>;
      case 'Marketing':
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/60">Marketing</span>;
      case 'Spare Parts':
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/60">Spare Parts</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">Other</span>;
    }
  };

  const columns: Column<ExpenseRecord>[] = [
    {
      key: 'id',
      header: 'Expense ID',
      sortable: true,
      width: '12%',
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
      key: 'category',
      header: 'Category',
      sortable: true,
      width: '14%',
      render: (item) => getCategoryBadge(item.category),
    },
    {
      key: 'description',
      header: 'Description',
      sortable: true,
      width: '26%',
      render: (item) => (
        <span className="font-medium text-slate-800 text-xs block truncate max-w-[280px]">
          {item.description}
        </span>
      ),
    },
    {
      key: 'branch',
      header: 'Branch',
      sortable: true,
      width: '11%',
      render: (item) => (
        <span className="text-slate-600 text-xs font-medium">
          {item.branch === 'branch-1' ? 'Branch 1' : 'Branch 2'}
        </span>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      sortable: true,
      align: 'right',
      width: '13%',
      render: (item) => (
        <span className="font-bold text-slate-900 text-xs sm:text-[13px] tabular-nums">
          {formatCurrency(item.amount)}
        </span>
      ),
    },
    {
      key: 'addedBy',
      header: 'Added By',
      sortable: true,
      width: '12%',
      render: (item) => (
        <span className="text-slate-600 text-xs font-medium">{item.addedBy}</span>
      ),
    },
  ];

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Expenses</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Monitor and track operational expenditure, salaries, utility bills & logistics overhead
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAddExpenseModalOpen(true)}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            + Add Expense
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Date Range
            </label>
            <DatePicker value={dateRange} onChange={setDateRange} className="w-full text-xs" />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Category
            </label>
            <Select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Categories' },
                { value: 'salary', label: 'Salary & Payroll' },
                { value: 'rent', label: 'Rent' },
                { value: 'electricity', label: 'Electricity' },
                { value: 'transport', label: 'Transport' },
                { value: 'marketing', label: 'Marketing' },
                { value: 'spare parts', label: 'Spare Parts' },
                { value: 'other', label: 'Other' },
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
              Added By / User
            </label>
            <Select
              value={userFilter}
              onChange={(e) => setUserFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Users' },
                { value: 'admin user', label: 'Admin User' },
                { value: 'rahul jadhav', label: 'Rahul Jadhav' },
                { value: 'sneha kulkarni', label: 'Sneha Kulkarni' },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Expenses Data Table */}
      <Card className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-2.5 border-b border-slate-100 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-800">Expense Ledger</span>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200/60 rounded-full">
              {filteredExpenses.length} Records
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500">
              Total Filtered Overhead:{' '}
              <strong className="text-rose-600 font-bold tabular-nums">
                {formatCurrency(totalExpenseAmount)}
              </strong>
            </span>

            {(categoryFilter !== 'all' || userFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('all');
                  setUserFilter('all');
                }}
                className="text-xs text-brand-600 hover:underline flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>
        </div>

        <DataTable
          columns={columns}
          data={filteredExpenses}
          keyExtractor={(item) => item.id}
          pageSize={5}
          compact={true}
          showPagination={true}
        />
      </Card>
    </div>
  );
};
