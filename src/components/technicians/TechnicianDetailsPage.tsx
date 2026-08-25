import React, { useState } from 'react';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import {
  ArrowLeft,
  Phone,
  Mail,
  Building2,
  Calendar,
  Star,
  HardHat,
} from 'lucide-react';

export const TechnicianDetailsPage: React.FC = () => {
  const { selectedTechnician, technicians, setTechniciansSubView, serviceJobs, navigateToServiceDetails } = useApp();
  const [activeTab, setActiveTab] = useState<
    'overview' | 'assignedJobs' | 'completedJobs' | 'performance' | 'earnings'
  >('overview');

  const tech = selectedTechnician || technicians[0];

  if (!tech) return null;

  const assignedJobsList = serviceJobs.filter((j) => j.technician.toLowerCase() === tech.name.toLowerCase());

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setTechniciansSubView('list')}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            title="Back to Technicians Directory"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              Technician Details - {tech.name}
            </h2>
            <p className="text-xs text-slate-500">Field performance analytics, job completion rates and service revenues</p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setTechniciansSubView('list')}
        >
          Back to Directory
        </Button>
      </div>

      {/* Main Grid: Left Profile Card & Right Metrics + Performance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left Profile Summary Card */}
        <Card className="p-5 flex flex-col items-center text-center space-y-3">
          <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center text-brand-600 border-2 border-brand-500 shadow-md">
            <HardHat className="w-10 h-10" />
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">{tech.name}</h3>
            <p className="text-xs text-slate-500 font-semibold">{tech.role}</p>
          </div>

          <div className="w-full pt-3 border-t border-slate-100 space-y-2 text-xs text-left">
            <div className="flex items-center gap-2 text-slate-600">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>{tech.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>{tech.email}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Building2 className="w-3.5 h-3.5 text-slate-400" />
              <span>{tech.branchName}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>Joined: {tech.joiningDate}</span>
            </div>
          </div>

          <div className="w-full pt-2">
            <span className="w-full block py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Status: Active on Field
            </span>
          </div>
        </Card>

        {/* Right 2 Columns: 3 Summary Cards + Dual Bar Chart + Rating */}
        <div className="lg:col-span-2 space-y-4">
          {/* 3 Metric Cards + Rating */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Card className="p-3">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Assigned Jobs</span>
              <p className="text-xl font-bold text-slate-900 mt-1 tabular-nums">{tech.assignedJobs}</p>
            </Card>

            <Card className="p-3">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Completed Jobs</span>
              <p className="text-xl font-bold text-emerald-600 mt-1 tabular-nums">{tech.completedJobs}</p>
            </Card>

            <Card className="p-3">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Pending Jobs</span>
              <p className="text-xl font-bold text-amber-600 mt-1 tabular-nums">{tech.pendingJobs}</p>
            </Card>

            <Card className="p-3 flex flex-col items-center justify-center bg-amber-50/50 border-amber-200/80">
              <span className="text-[10px] font-bold text-amber-800 uppercase">Rating Score</span>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-lg font-bold text-amber-800">{tech.rating}</span>
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              </div>
              <span className="text-[9px] text-amber-600 font-medium">Out of 5.0</span>
            </Card>
          </div>

          {/* Monthly Performance Chart */}
          <Card className="p-4 sm:p-5">
            <div className="pb-3 mb-3 border-b border-slate-100 flex items-center justify-between">
              <div>
                <CardTitle className="text-sm sm:text-base">Monthly Performance & Revenue</CardTitle>
                <CardDescription className="text-xs">Job completions vs billed service revenues (in ₹)</CardDescription>
              </div>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tech.performanceHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="left" tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: '8px', fontSize: '11px', border: '1px solid #E2E8F0' }}
                    formatter={(value: any, name: any) => [
                      name === 'Revenue (₹)' ? formatCurrency(Number(value)) : value,
                      name,
                    ]}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Bar yAxisId="left" dataKey="completedJobs" name="Completed Jobs" fill="#7C3AED" radius={[4, 4, 0, 0]} barSize={16} />
                  <Bar yAxisId="right" dataKey="revenue" name="Revenue (₹)" fill="#059669" radius={[4, 4, 0, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>

      {/* 5 Profile Tabs */}
      <Card className="p-4 sm:p-5">
        <div className="flex border-b border-slate-200 mb-4 overflow-x-auto">
          {[
            { key: 'overview', label: 'Overview' },
            { key: 'assignedJobs', label: 'Assigned Jobs' },
            { key: 'completedJobs', label: 'Completed Jobs' },
            { key: 'performance', label: 'Performance' },
            { key: 'earnings', label: 'Earnings' },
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

        {/* Tab Content: Assigned Jobs */}
        {activeTab === 'assignedJobs' && (
          <div className="overflow-x-auto rounded-lg border border-slate-200 animate-in fade-in duration-150">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="px-3.5 py-2.5">Service ID</th>
                  <th className="px-3.5 py-2.5">Customer</th>
                  <th className="px-3.5 py-2.5">Appliance</th>
                  <th className="px-3.5 py-2.5">Problem</th>
                  <th className="px-3.5 py-2.5">Status</th>
                  <th className="px-3.5 py-2.5 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {assignedJobsList.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-slate-400">
                      No active jobs assigned currently.
                    </td>
                  </tr>
                ) : (
                  assignedJobsList.map((j) => (
                    <tr key={j.id} className="hover:bg-slate-50/50">
                      <td className="px-3.5 py-2.5 font-bold text-brand-600">
                        <button
                          type="button"
                          onClick={() => navigateToServiceDetails(j)}
                          className="hover:underline"
                        >
                          {j.id}
                        </button>
                      </td>
                      <td className="px-3.5 py-2.5 font-medium">{j.customerName}</td>
                      <td className="px-3.5 py-2.5">{j.appliance} - {j.brand}</td>
                      <td className="px-3.5 py-2.5 text-slate-600 truncate max-w-xs">{j.problemDescription}</td>
                      <td className="px-3.5 py-2.5"><StatusBadge status={j.status} size="sm" /></td>
                      <td className="px-3.5 py-2.5 text-right font-bold text-slate-900 tabular-nums">{formatCurrency(j.totalAmount)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab Content: Overview */}
        {activeTab === 'overview' && (
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-2 animate-in fade-in duration-150">
            <h4 className="font-bold text-slate-800 text-sm mb-1">Technician Operational Summary</h4>
            <p>
              {tech.name} has maintained a stellar customer satisfaction rating of <strong>{tech.rating} / 5.0</strong> across {tech.completedJobs} completed repairs.
            </p>
            <p>Specialization: Split Air Conditioners, Inverter Compressor Overhauls, and Frost-Free Refrigerators.</p>
          </div>
        )}

        {/* Tab Content: Completed Jobs */}
        {activeTab === 'completedJobs' && (
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 animate-in fade-in duration-150">
            <span>Total Completed Jobs: </span>
            <span className="font-bold text-emerald-600 text-sm ml-1">{tech.completedJobs} Successful Repairs</span>
          </div>
        )}

        {/* Tab Content: Performance */}
        {activeTab === 'performance' && (
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 animate-in fade-in duration-150">
            <span>Overall Service Score: </span>
            <span className="font-bold text-amber-700 text-sm ml-1">{tech.rating} / 5.0 Stars (Excellent)</span>
          </div>
        )}

        {/* Tab Content: Earnings */}
        {activeTab === 'earnings' && (
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 animate-in fade-in duration-150">
            <span>Total Service Revenue Generated: </span>
            <span className="font-bold text-emerald-600 text-sm ml-1">{formatCurrency(tech.revenue)}</span>
          </div>
        )}
      </Card>
    </div>
  );
};
