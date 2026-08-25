import React, { useState, useMemo } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import type { Employee } from '../../types';
import {
  Plus,
  Search,
  Eye,
  RefreshCw
} from 'lucide-react';

export const EmployeeListPage: React.FC = () => {
  const {
    employees,
    selectedBranch,
    setSelectedBranch,
    navigateToEmployee,
    setIsAddEmployeeModalOpen,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      if (selectedBranch !== 'all' && emp.branch !== selectedBranch) return false;
      if (roleFilter !== 'all' && emp.role.toLowerCase() !== roleFilter.toLowerCase()) return false;
      if (statusFilter !== 'all' && emp.status.toLowerCase() !== statusFilter.toLowerCase()) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          emp.name.toLowerCase().includes(q) ||
          emp.phone.includes(q) ||
          emp.role.toLowerCase().includes(q) ||
          emp.email.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [employees, selectedBranch, roleFilter, statusFilter, searchQuery]);

  const columns: Column<Employee>[] = [
    {
      key: 'name',
      header: 'Employee Name',
      sortable: true,
      width: '22%',
      render: (item) => (
        <div className="flex items-center gap-2.5 py-0.5">
          <div className="w-7 h-7 rounded-full bg-brand-600 text-white font-bold text-xs flex items-center justify-center flex-shrink-0">
            {item.name.charAt(0)}
          </div>
          <div>
            <button
              type="button"
              onClick={() => navigateToEmployee(item)}
              className="font-bold text-brand-600 hover:text-brand-800 hover:underline transition-colors text-xs sm:text-[13px] block text-left"
            >
              {item.name}
            </button>
            <span className="text-[10px] text-slate-400 font-normal">{item.email}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Role',
      sortable: true,
      width: '16%',
      render: (item) => (
        <span className="font-semibold text-slate-700 text-xs bg-slate-100 px-2 py-0.5 rounded leading-none">
          {item.role}
        </span>
      ),
    },
    {
      key: 'branch',
      header: 'Branch',
      sortable: true,
      width: '13%',
      render: (item) => (
        <span className="text-slate-600 text-xs font-medium whitespace-nowrap">
          {item.branch === 'branch-1' ? 'Branch 1' : 'Branch 2'}
        </span>
      ),
    },
    {
      key: 'phone',
      header: 'Phone',
      sortable: true,
      width: '13%',
      render: (item) => (
        <span className="text-slate-700 font-medium text-xs whitespace-nowrap">{item.phone}</span>
      ),
    },
    {
      key: 'attendance',
      header: 'Attendance',
      sortable: true,
      align: 'center',
      width: '11%',
      render: (item) => (
        <span className="font-bold text-emerald-600 text-xs bg-emerald-50 px-2 py-0.5 rounded">
          {item.attendance}
        </span>
      ),
    },
    {
      key: 'salary',
      header: 'Salary',
      sortable: true,
      align: 'right',
      width: '12%',
      render: (item) => (
        <span className="font-bold text-slate-800 text-xs sm:text-[13px] tabular-nums">
          {formatCurrency(item.salary)}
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
      width: '9%',
      render: (item) => (
        <div className="flex items-center justify-center gap-1.5" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => navigateToEmployee(item)}
            className="p-1 text-slate-400 hover:text-brand-600 hover:bg-blue-50 rounded transition-colors"
            title="View Details"
          >
            <Eye className="w-3.5 h-3.5" />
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
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Employees Directory</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage store technicians, sales executives, accountants and payroll attendance
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setIsAddEmployeeModalOpen(true)}
          leftIcon={<Plus className="w-3.5 h-3.5" />}
        >
          Add Employee
        </Button>
      </div>

      {/* Filter Toolbar */}
      <Card className="p-3.5 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Search Employee
            </label>
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                type="text"
                placeholder="Search name, phone, role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
              />
            </div>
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
              Role
            </label>
            <Select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Roles' },
                { value: 'technician', label: 'Technician' },
                { value: 'senior technician', label: 'Senior Technician' },
                { value: 'sales executive', label: 'Sales Executive' },
                { value: 'accountant', label: 'Accountant' },
                { value: 'store incharge', label: 'Store Incharge' },
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Status
            </label>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'active', label: 'Active' },
                { value: 'on leave', label: 'On Leave' },
                { value: 'inactive', label: 'Inactive' },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Employee Data Table */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-800">All Staff Members</span>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-50 text-brand-700 border border-blue-200/60 rounded-full">
              {filteredEmployees.length} Staff
            </span>
          </div>

          {(searchQuery || roleFilter !== 'all' || statusFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setRoleFilter('all');
                setStatusFilter('all');
              }}
              className="text-xs text-brand-600 hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Reset Filters
            </button>
          )}
        </div>

        <DataTable
          columns={columns}
          data={filteredEmployees}
          keyExtractor={(item) => item.id}
          pageSize={5}
          compact={true}
          showPagination={true}
          onRowClick={(item) => navigateToEmployee(item)}
        />
      </Card>
    </div>
  );
};
