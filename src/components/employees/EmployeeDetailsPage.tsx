import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import {
  ArrowLeft,
  Phone,
  Mail,
  Building2,
  Calendar,
} from 'lucide-react';

export const EmployeeDetailsPage: React.FC = () => {
  const { selectedEmployee, employees, setEmployeesSubView } = useApp();
  const [activeTab, setActiveTab] = useState<
    'overview' | 'attendance' | 'salary' | 'advances' | 'bonuses' | 'deductions' | 'assignedWork'
  >('overview');

  const emp = selectedEmployee || employees[0];

  if (!emp) return null;

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setEmployeesSubView('list')}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            title="Back to Employees Directory"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              Employee Profile - {emp.name}
            </h2>
            <p className="text-xs text-slate-500">Staff records, attendance logs, payroll advances and job duties</p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setEmployeesSubView('list')}
        >
          Back to Staff List
        </Button>
      </div>

      {/* Profile Header Banner */}
      <Card className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-brand-600 text-white font-bold text-xl flex items-center justify-center shadow-md">
              {emp.name.charAt(0)}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="text-base sm:text-lg font-bold text-slate-900">{emp.name}</h3>
                <span className="text-xs font-semibold bg-blue-50 text-brand-700 px-2.5 py-0.5 rounded-full border border-blue-200/60">
                  {emp.role}
                </span>
                <StatusBadge status={emp.status} size="sm" />
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-slate-400" /> {emp.phone}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-slate-400" /> {emp.email}
                </span>
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" /> {emp.branchName}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" /> Joined {emp.joiningDate}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs & Content */}
      <Card className="p-4 sm:p-5">
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 mb-4 overflow-x-auto">
          {[
            { key: 'overview', label: 'Overview' },
            { key: 'attendance', label: 'Attendance' },
            { key: 'salary', label: 'Salary & Payroll' },
            { key: 'advances', label: 'Advances' },
            { key: 'bonuses', label: 'Bonuses' },
            { key: 'deductions', label: 'Deductions' },
            { key: 'assignedWork', label: 'Assigned Work' },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveTab(t.key as any)}
              className={`pb-2.5 px-3.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === t.key
                  ? 'border-brand-600 text-brand-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-in fade-in duration-150">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2 text-xs">
              <h4 className="font-bold text-slate-800 text-sm mb-1">Employment Information</h4>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Employee ID:</span>
                <span className="font-semibold text-slate-800">{emp.id}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Designation:</span>
                <span className="font-semibold text-slate-800">{emp.role}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Branch Station:</span>
                <span className="font-semibold text-slate-800">{emp.branchName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Official Email:</span>
                <span className="font-semibold text-slate-800">{emp.email}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Current Status:</span>
                <span className="font-semibold text-emerald-600">{emp.status}</span>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2 text-xs">
              <h4 className="font-bold text-slate-800 text-sm mb-1">Payroll & Compensation</h4>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Monthly Base Salary:</span>
                <span className="font-bold text-slate-800 text-sm">{formatCurrency(emp.salary)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Monthly Attendance:</span>
                <span className="font-semibold text-emerald-600">{emp.attendance} Days</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Recent Advances:</span>
                <span className="font-medium text-slate-700">{formatCurrency(emp.advances || 0)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Residential Address:</span>
                <span className="font-medium text-slate-700">{emp.address}</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Attendance */}
        {activeTab === 'attendance' && (
          <div className="space-y-3 animate-in fade-in duration-150">
            <div className="flex items-center justify-between bg-emerald-50/70 p-3 rounded-xl border border-emerald-200 text-xs">
              <div>
                <span className="font-bold text-emerald-800 text-sm block">Current Month Attendance: {emp.attendance}</span>
                <span className="text-emerald-700">96.1% on-time attendance recorded for May 2024</span>
              </div>
              <span className="font-bold text-emerald-700 bg-white px-2.5 py-1 rounded-lg border border-emerald-200 shadow-2xs">
                Present
              </span>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                    <th className="px-3.5 py-2.5">Date</th>
                    <th className="px-3.5 py-2.5">Check-In</th>
                    <th className="px-3.5 py-2.5">Check-Out</th>
                    <th className="px-3.5 py-2.5">Working Hours</th>
                    <th className="px-3.5 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {['05 May', '04 May', '03 May', '02 May', '01 May'].map((d) => (
                    <tr key={d} className="hover:bg-slate-50/50">
                      <td className="px-3.5 py-2.5 font-medium">{d} 2024</td>
                      <td className="px-3.5 py-2.5 text-slate-600">09:30 AM</td>
                      <td className="px-3.5 py-2.5 text-slate-600">07:00 PM</td>
                      <td className="px-3.5 py-2.5 font-semibold text-slate-800">9h 30m</td>
                      <td className="px-3.5 py-2.5">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Present
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Salary */}
        {activeTab === 'salary' && (
          <div className="space-y-3 animate-in fade-in duration-150">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-500 block">Calculated Net Payout</span>
                <span className="text-lg font-bold text-slate-900 tabular-nums">
                  {formatCurrency(emp.salary + (emp.bonuses || 0) - (emp.advances || 0) - (emp.deductions || 0))}
                </span>
              </div>
              <span className="px-2.5 py-1 text-xs font-bold bg-blue-50 text-brand-700 rounded-lg border border-blue-200">
                May 2024 Payslip
              </span>
            </div>
          </div>
        )}

        {/* Tab 4: Advances */}
        {activeTab === 'advances' && (
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 animate-in fade-in duration-150">
            <span>Total Outstanding Advances: </span>
            <span className="font-bold text-rose-600 text-sm ml-1">{formatCurrency(emp.advances || 0)}</span>
          </div>
        )}

        {/* Tab 5: Bonuses */}
        {activeTab === 'bonuses' && (
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 animate-in fade-in duration-150">
            <span>Performance & Incentive Bonuses: </span>
            <span className="font-bold text-emerald-600 text-sm ml-1">{formatCurrency(emp.bonuses || 0)}</span>
          </div>
        )}

        {/* Tab 6: Deductions */}
        {activeTab === 'deductions' && (
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 animate-in fade-in duration-150">
            <span>Total Deductions: </span>
            <span className="font-bold text-slate-800 text-sm ml-1">{formatCurrency(emp.deductions || 0)}</span>
          </div>
        )}

        {/* Tab 7: Assigned Work */}
        {activeTab === 'assignedWork' && (
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 animate-in fade-in duration-150">
            <span className="font-bold text-slate-800 block text-sm mb-1">Active Job Assignments:</span>
            <span>Currently assigned to {emp.assignedWorkCount || 6} customer appliance service tickets.</span>
          </div>
        )}
      </Card>
    </div>
  );
};
