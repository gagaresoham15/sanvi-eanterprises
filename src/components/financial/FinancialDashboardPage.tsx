import React from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { DatePicker } from '../ui/DatePicker';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Download,
  FileText,
  Building2,
  PieChart as PieIcon,
  ShoppingBag,
  Wrench,
  AlertCircle
} from 'lucide-react';

const incomeVsExpensesData = [
  { date: '01 May', income: 180000, expenses: 60000 },
  { date: '06 May', income: 240000, expenses: 75000 },
  { date: '11 May', income: 380000, expenses: 140000 },
  { date: '16 May', income: 290000, expenses: 95000 },
  { date: '21 May', income: 340000, expenses: 85000 },
  { date: '26 May', income: 260000, expenses: 70000 },
  { date: '31 May', income: 420000, expenses: 110000 },
];

const monthlyProfitTrendData = [
  { month: '01 May', profit: 120000 },
  { month: '06 May', profit: 165000 },
  { month: '11 May', profit: 240000 },
  { month: '16 May', profit: 195000 },
  { month: '21 May', profit: 255000 },
  { month: '26 May', profit: 190000 },
  { month: '31 May', profit: 310000 },
];

const expenseCategoryBreakdown = [
  { name: 'Salary', value: 170000, percentage: '40%', color: '#2563EB' },
  { name: 'Rent', value: 85000, percentage: '20%', color: '#EC4899' },
  { name: 'Electricity', value: 51000, percentage: '12%', color: '#F59E0B' },
  { name: 'Transport', value: 34200, percentage: '8%', color: '#06B6D4' },
  { name: 'Marketing', value: 29750, percentage: '7%', color: '#10B981' },
  { name: 'Spare Parts', value: 29750, percentage: '7%', color: '#8B5CF6' },
  { name: 'Other', value: 25600, percentage: '6%', color: '#64748B' },
];

export const FinancialDashboardPage: React.FC = () => {
  const {
    selectedBranch,
    dateRange,
    setDateRange,
    setIsProfitLossModalOpen,
    setIsExportModalOpen,
  } = useApp();

  const isBranch2 = selectedBranch === 'branch-2';
  const isBranch1 = selectedBranch === 'branch-1';

  const totalIncome = isBranch2 ? 530000 : isBranch1 ? 745000 : 1275000;
  const productSales = isBranch2 ? 289200 : isBranch1 ? 394800 : 684000;
  const serviceIncome = isBranch2 ? 240800 : isBranch1 ? 350200 : 591000;
  const totalExpenses = isBranch2 ? 180300 : isBranch1 ? 245000 : 425300;
  const estimatedProfit = totalIncome - totalExpenses;
  const pendingPayments = isBranch2 ? 98400 : isBranch1 ? 161850 : 260250;

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Financial Dashboard</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Gross income vs operational costs, net profit margins, and branch financial ledger
          </p>
        </div>

        <div className="flex items-center gap-2">
          <DatePicker value={dateRange} onChange={setDateRange} className="text-xs w-48 hidden sm:block" />

          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsProfitLossModalOpen(true)}
            leftIcon={<FileText className="w-3.5 h-3.5 text-brand-600" />}
          >
            P&L Statement
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsExportModalOpen(true)}
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            Export Report
          </Button>
        </div>
      </div>

      {/* 6 Top Financial KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <Card className="p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Income</span>
            <div className="w-6 h-6 rounded-lg bg-blue-50 text-brand-600 flex items-center justify-center">
              <DollarSign className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-lg sm:text-xl font-bold text-slate-900 mt-1 tabular-nums">
            {formatCurrency(totalIncome)}
          </p>
          <span className="text-[10px] text-emerald-600 font-semibold mt-0.5 block">▲ +16.2% vs last mo</span>
        </Card>

        <Card className="p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Product Sales</span>
            <div className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <ShoppingBag className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-lg sm:text-xl font-bold text-slate-900 mt-1 tabular-nums">
            {formatCurrency(productSales)}
          </p>
          <span className="text-[10px] text-emerald-600 font-semibold mt-0.5 block">▲ +14.5% vs last mo</span>
        </Card>

        <Card className="p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Service Income</span>
            <div className="w-6 h-6 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center">
              <Wrench className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-lg sm:text-xl font-bold text-slate-900 mt-1 tabular-nums">
            {formatCurrency(serviceIncome)}
          </p>
          <span className="text-[10px] text-emerald-600 font-semibold mt-0.5 block">▲ +18.7% vs last mo</span>
        </Card>

        <Card className="p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Expenses</span>
            <div className="w-6 h-6 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <TrendingDown className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-lg sm:text-xl font-bold text-rose-600 mt-1 tabular-nums">
            {formatCurrency(totalExpenses)}
          </p>
          <span className="text-[10px] text-rose-700 font-semibold mt-0.5 block">▲ +4.3% vs last mo</span>
        </Card>

        <Card className="p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Estimated Profit</span>
            <div className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-lg sm:text-xl font-bold text-emerald-600 mt-1 tabular-nums">
            {formatCurrency(estimatedProfit)}
          </p>
          <span className="text-[10px] text-emerald-700 font-semibold mt-0.5 block">▲ +21.4% margin</span>
        </Card>

        <Card className="p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Pending Payments</span>
            <div className="w-6 h-6 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <AlertCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-lg sm:text-xl font-bold text-amber-600 mt-1 tabular-nums">
            {formatCurrency(pendingPayments)}
          </p>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Outstanding balance</span>
        </Card>
      </div>

      {/* 3 Visual Financial Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Chart 1: Income vs Expenses */}
        <Card className="p-4 sm:p-5">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
            <h3 className="text-xs sm:text-sm font-bold text-slate-800">Income vs Expenses</h3>
            <span className="text-[10px] font-semibold text-slate-400">May 2024</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={incomeVsExpensesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expensesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip
                  formatter={(val: any) => formatCurrency(Number(val))}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff', fontSize: '11px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <Area type="monotone" dataKey="income" name="Income" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#incomeGradient)" />
                <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#expensesGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Chart 2: Monthly Trend (Profit) */}
        <Card className="p-4 sm:p-5">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
            <h3 className="text-xs sm:text-sm font-bold text-slate-800">Monthly Trend (Profit)</h3>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
              +21.4% Growth
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyProfitTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip
                  formatter={(val: any) => formatCurrency(Number(val))}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff', fontSize: '11px' }}
                />
                <Bar dataKey="profit" name="Net Profit" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Chart 3: Expense Breakdown (Donut) */}
        <Card className="p-4 sm:p-5">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
            <h3 className="text-xs sm:text-sm font-bold text-slate-800">Expense Breakdown</h3>
            <span className="text-[10px] font-semibold text-slate-400">₹4,25,300 Total</span>
          </div>

          <div className="h-56 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseCategoryBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {expenseCategoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any) => formatCurrency(Number(val))}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff', fontSize: '11px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Branch Comparison Table & Top Expenses */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Branch Comparison (2 cols) */}
        <Card className="lg:col-span-2 p-4 sm:p-5">
          <div className="flex items-center gap-2 pb-3 mb-3 border-b border-slate-100">
            <Building2 className="w-4 h-4 text-brand-600" />
            <h3 className="text-sm font-bold text-slate-800">Branch-wise Financial Comparison</h3>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="px-3.5 py-2.5">Branch</th>
                  <th className="px-3.5 py-2.5 text-right">Total Income</th>
                  <th className="px-3.5 py-2.5 text-right">Product Sales</th>
                  <th className="px-3.5 py-2.5 text-right">Service Income</th>
                  <th className="px-3.5 py-2.5 text-right">Expenses</th>
                  <th className="px-3.5 py-2.5 text-right">Profit / Loss</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr className="hover:bg-slate-50/50">
                  <td className="px-3.5 py-2.5 font-bold text-slate-900">Branch 1 - Mumbai Main</td>
                  <td className="px-3.5 py-2.5 text-right font-bold text-slate-900 tabular-nums">₹ 7,45,000</td>
                  <td className="px-3.5 py-2.5 text-right font-semibold text-slate-700 tabular-nums">₹ 3,95,000</td>
                  <td className="px-3.5 py-2.5 text-right font-semibold text-slate-700 tabular-nums">₹ 3,50,000</td>
                  <td className="px-3.5 py-2.5 text-right font-bold text-rose-600 tabular-nums">₹ 2,45,000</td>
                  <td className="px-3.5 py-2.5 text-right font-bold text-emerald-600 tabular-nums">₹ 5,00,000</td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="px-3.5 py-2.5 font-bold text-slate-900">Branch 2 - Pune East</td>
                  <td className="px-3.5 py-2.5 text-right font-bold text-slate-900 tabular-nums">₹ 5,30,000</td>
                  <td className="px-3.5 py-2.5 text-right font-semibold text-slate-700 tabular-nums">₹ 2,89,200</td>
                  <td className="px-3.5 py-2.5 text-right font-semibold text-slate-700 tabular-nums">₹ 2,41,000</td>
                  <td className="px-3.5 py-2.5 text-right font-bold text-rose-600 tabular-nums">₹ 1,80,300</td>
                  <td className="px-3.5 py-2.5 text-right font-bold text-emerald-600 tabular-nums">₹ 3,49,700</td>
                </tr>
                <tr className="bg-slate-50/80 font-bold border-t border-slate-200">
                  <td className="px-3.5 py-2.5 text-brand-700">Total Network Consolidated</td>
                  <td className="px-3.5 py-2.5 text-right text-slate-900 tabular-nums">₹ 12,75,000</td>
                  <td className="px-3.5 py-2.5 text-right tabular-nums">₹ 6,84,000</td>
                  <td className="px-3.5 py-2.5 text-right tabular-nums">₹ 5,91,000</td>
                  <td className="px-3.5 py-2.5 text-right text-rose-700 tabular-nums">₹ 4,25,300</td>
                  <td className="px-3.5 py-2.5 text-right text-emerald-700 tabular-nums">₹ 8,49,700</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>

        {/* Top Expenses List (1 col) */}
        <Card className="p-4 sm:p-5">
          <div className="flex items-center gap-2 pb-3 mb-3 border-b border-slate-100">
            <PieIcon className="w-4 h-4 text-brand-600" />
            <h3 className="text-sm font-bold text-slate-800">Top Major Expenses</h3>
          </div>

          <div className="space-y-2.5 text-xs">
            {expenseCategoryBreakdown.slice(0, 5).map((item) => (
              <div key={item.name} className="flex items-center justify-between py-1 border-b border-slate-100 last:border-0">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="font-semibold text-slate-800">{item.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 font-mono text-[11px]">{item.percentage}</span>
                  <span className="font-bold text-slate-900 tabular-nums">{formatCurrency(item.value)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
