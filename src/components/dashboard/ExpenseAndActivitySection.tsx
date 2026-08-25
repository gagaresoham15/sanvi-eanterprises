import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { mockExpenseBreakdownData, mockActivities } from '../../data/mockData';
import { formatCurrency } from '../../utils/cn';
import { ShoppingCart, Wrench, CreditCard, Package, TrendingDown, Clock } from 'lucide-react';

export const ExpenseAndActivitySection: React.FC = () => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'sale':
        return <ShoppingCart className="w-3.5 h-3.5" />;
      case 'service':
        return <Wrench className="w-3.5 h-3.5" />;
      case 'payment':
        return <CreditCard className="w-3.5 h-3.5" />;
      case 'stock':
        return <Package className="w-3.5 h-3.5" />;
      default:
        return <TrendingDown className="w-3.5 h-3.5" />;
    }
  };

  const CustomPieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-white/95 backdrop-blur-xs p-2.5 rounded-xl shadow-popover border border-slate-100 text-xs min-w-[140px]">
          <p className="font-semibold text-slate-800 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: data.payload.color }} />
            {data.name}
          </p>
          <p className="font-bold text-slate-900 mt-1">{formatCurrency(data.value)}</p>
        </div>
      );
    }
    return null;
  };

  const totalExpense = mockExpenseBreakdownData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
      {/* Expense Breakdown Donut Chart */}
      <Card className="flex flex-col">
        <div className="pb-3.5 mb-2 border-b border-slate-100">
          <CardTitle>Expense Breakdown</CardTitle>
          <CardDescription>Operational overhead breakdown for current billing cycle</CardDescription>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4 pt-2">
          <div className="w-full h-52 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip content={<CustomPieTooltip />} />
                <Pie
                  data={mockExpenseBreakdownData}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {mockExpenseBreakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Total</span>
              <span className="text-sm font-bold text-slate-900">{formatCurrency(totalExpense)}</span>
            </div>
          </div>

          {/* Legend Items */}
          <div className="space-y-2 text-xs">
            {mockExpenseBreakdownData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600 font-medium">{item.name}</span>
                </div>
                <span className="font-semibold text-slate-800">{formatCurrency(item.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Recent Activities Timeline */}
      <Card className="flex flex-col">
        <div className="pb-3.5 mb-2 border-b border-slate-100 flex items-center justify-between">
          <div>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Live audit logs across sales, services, and inventory</CardDescription>
          </div>
          <Clock className="w-4 h-4 text-slate-400" />
        </div>

        <div className="space-y-3 pt-2">
          {mockActivities.map((act) => (
            <div
              key={act.id}
              className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-colors gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${act.iconColor}`}>
                  {getActivityIcon(act.type)}
                </div>
                <p className="text-xs font-semibold text-slate-800 truncate">{act.title}</p>
              </div>
              <span className="text-[11px] text-slate-400 flex-shrink-0 font-medium">{act.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
