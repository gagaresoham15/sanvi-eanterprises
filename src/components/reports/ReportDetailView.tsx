import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { DatePicker } from '../ui/DatePicker';
import { DataTable } from '../ui/DataTable';
import type { Column } from '../ui/DataTable';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import {
  ArrowLeft,
  Download,
  Printer,
} from 'lucide-react';

interface ReportTableRow {
  id: string;
  metric: string;
  category: string;
  branch1Value: number;
  branch2Value: number;
  totalValue: number;
  status: string;
}

export const ReportDetailView: React.FC = () => {
  const {
    activeReportId,
    reportConfigs,
    selectedBranch,
    setSelectedBranch,
    dateRange,
    setDateRange,
    setReportsSubView,
  } = useApp();

  const activeReport = reportConfigs.find((r) => r.id === activeReportId) || reportConfigs[0];

  const reportChartData = [
    { name: 'Week 1', branch1: 185000, branch2: 125000 },
    { name: 'Week 2', branch1: 210000, branch2: 145000 },
    { name: 'Week 3', branch1: 175000, branch2: 130000 },
    { name: 'Week 4', branch1: 245000, branch2: 180000 },
  ];

  const reportTableData: ReportTableRow[] = [
    { id: '1', metric: 'Air Conditioners (Split & Inverter)', category: 'Sales', branch1Value: 320000, branch2Value: 240000, totalValue: 560000, status: 'Peak' },
    { id: '2', metric: 'Refrigerators (Double Door & Frost Free)', category: 'Sales', branch1Value: 195000, branch2Value: 165000, totalValue: 360000, status: 'Steady' },
    { id: '3', metric: 'Washing Machines (Front & Top Load)', category: 'Sales', branch1Value: 125000, branch2Value: 95000, totalValue: 220000, status: 'Growing' },
    { id: '4', metric: 'Compressor & Gas Overhaul Services', category: 'Services', branch1Value: 85000, branch2Value: 65000, totalValue: 150000, status: 'High Margin' },
    { id: '5', metric: 'PCB & Electronics Repair Jobs', category: 'Services', branch1Value: 45000, branch2Value: 35000, totalValue: 80000, status: 'Steady' },
  ];

  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Metric / Item,Category,Branch 1 (Mumbai),Branch 2 (Pune),Consolidated Total,Trend\r\n';
    reportTableData.forEach((r) => {
      csvContent += `"${r.metric}","${r.category}",${r.branch1Value},${r.branch2Value},${r.totalValue},"${r.status}"\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${activeReport?.title.replace(/\s+/g, '_')}_Report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const columns: Column<ReportTableRow>[] = [
    {
      key: 'metric',
      header: 'Segment / Metric',
      sortable: true,
      width: '32%',
      render: (item) => (
        <span className="font-bold text-slate-800 text-xs sm:text-[13px] block">{item.metric}</span>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      sortable: true,
      width: '14%',
      render: (item) => (
        <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-2 py-0.5 rounded">
          {item.category}
        </span>
      ),
    },
    {
      key: 'branch1Value',
      header: 'Branch 1 (Mumbai)',
      sortable: true,
      align: 'right',
      width: '18%',
      render: (item) => (
        <span className="font-semibold text-slate-700 text-xs tabular-nums">
          {formatCurrency(item.branch1Value)}
        </span>
      ),
    },
    {
      key: 'branch2Value',
      header: 'Branch 2 (Pune)',
      sortable: true,
      align: 'right',
      width: '18%',
      render: (item) => (
        <span className="font-semibold text-slate-700 text-xs tabular-nums">
          {formatCurrency(item.branch2Value)}
        </span>
      ),
    },
    {
      key: 'totalValue',
      header: 'Total Consolidated',
      sortable: true,
      align: 'right',
      width: '18%',
      render: (item) => (
        <span className="font-bold text-slate-900 text-xs sm:text-[13px] tabular-nums">
          {formatCurrency(item.totalValue)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setReportsSubView('hub')}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            title="Back to Reports Hub"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              {activeReport?.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{activeReport?.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            leftIcon={<Printer className="w-3.5 h-3.5" />}
          >
            Print
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={handleExportCSV}
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            Export CSV
          </Button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <Card className="p-3.5 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Date Period
            </label>
            <DatePicker value={dateRange} onChange={setDateRange} className="w-full text-xs" />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Branch Scope
            </label>
            <Select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value as any)}
              options={[
                { value: 'all', label: 'All Branches Consolidated' },
                { value: 'branch-1', label: 'Branch 1 - Mumbai Main' },
                { value: 'branch-2', label: 'Branch 2 - Pune East' },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <Card className="p-3.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Total Volume</span>
          <p className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 tabular-nums">₹ 13,70,000</p>
          <span className="text-[10px] text-emerald-600 font-semibold mt-0.5 block">▲ +14.2% vs prev month</span>
        </Card>

        <Card className="p-3.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Total Transactions</span>
          <p className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 tabular-nums">148</p>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Across all categories</span>
        </Card>

        <Card className="p-3.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Average Ticket Size</span>
          <p className="text-xl sm:text-2xl font-bold text-brand-600 mt-1 tabular-nums">₹ 9,256</p>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Per transaction avg</span>
        </Card>

        <Card className="p-3.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Active Branch Share</span>
          <p className="text-xl sm:text-2xl font-bold text-indigo-600 mt-1 tabular-nums">58% / 42%</p>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Mumbai vs Pune ratio</span>
        </Card>
      </div>

      {/* Recharts Visual Breakdown */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
          <h3 className="text-xs sm:text-sm font-bold text-slate-800">Weekly Performance Trend</h3>
          <span className="text-[10px] font-semibold text-slate-400">Branch 1 vs Branch 2</span>
        </div>

        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={reportChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip
                formatter={(val: any) => formatCurrency(Number(val))}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff', fontSize: '11px' }}
              />
              <Bar dataKey="branch1" name="Branch 1 (Mumbai)" fill="#2563EB" radius={[4, 4, 0, 0]} />
              <Bar dataKey="branch2" name="Branch 2 (Pune)" fill="#06B6D4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Detailed Report Table */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-slate-100">
          <span className="text-sm font-bold text-slate-800">Itemized Segment Breakdown</span>
          <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-50 text-brand-700 border border-blue-200/60 rounded-full">
            5 Segments
          </span>
        </div>

        <DataTable
          columns={columns}
          data={reportTableData}
          keyExtractor={(item) => item.id}
          pageSize={5}
          compact={true}
          showPagination={false}
        />
      </Card>
    </div>
  );
};
