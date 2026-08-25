import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { useApp } from '../../context/AppContext';
import { mockSalesOverviewData } from '../../data/mockData';
import { formatCurrency } from '../../utils/cn';

export const SalesOverviewChart: React.FC = () => {
  const { selectedBranch } = useApp();
  const data = mockSalesOverviewData[selectedBranch] || mockSalesOverviewData['all'];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 backdrop-blur-xs p-3 rounded-xl shadow-popover border border-slate-100 text-xs space-y-1.5 min-w-[170px]">
          <p className="font-bold text-slate-800 border-b border-slate-100 pb-1">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={`tooltip-${index}`} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                <span className="text-slate-500">{entry.name}:</span>
              </div>
              <span className="font-bold text-slate-900">{formatCurrency(entry.value)}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 mb-2 border-b border-slate-100 gap-2">
        <div>
          <CardTitle>Sales Overview</CardTitle>
          <CardDescription>Daily, Weekly and Monthly revenue trajectory</CardDescription>
        </div>

        {/* Custom Legend / Filter indicator */}
        <div className="flex items-center gap-3 text-xs flex-wrap">
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-600 inline-block" />
            <span className="font-medium text-[11px]">Daily Sales</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-full bg-warning-500 inline-block" />
            <span className="font-medium text-[11px]">Weekly Sales</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-full bg-cyanAccent-500 inline-block" />
            <span className="font-medium text-[11px]">Monthly Sales</span>
          </div>
        </div>
      </div>

      <div className="w-full h-72 sm:h-80 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            <XAxis
              dataKey="date"
              stroke="#94A3B8"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: '#E2E8F0' }}
            />
            <YAxis
              stroke="#94A3B8"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `₹${val / 1000}K`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              name="Daily Sales"
              dataKey="dailySales"
              stroke="#2563EB"
              strokeWidth={2.5}
              dot={{ r: 3.5, fill: '#2563EB', strokeWidth: 1.5, stroke: '#FFFFFF' }}
              activeDot={{ r: 5, fill: '#2563EB', stroke: '#EFF6FF', strokeWidth: 3 }}
            />
            <Line
              type="monotone"
              name="Weekly Sales"
              dataKey="weeklySales"
              stroke="#F59E0B"
              strokeWidth={2.5}
              dot={{ r: 3.5, fill: '#F59E0B', strokeWidth: 1.5, stroke: '#FFFFFF' }}
              activeDot={{ r: 5, fill: '#F59E0B', stroke: '#FEF3C7', strokeWidth: 3 }}
            />
            <Line
              type="monotone"
              name="Monthly Sales"
              dataKey="monthlySales"
              stroke="#06B6D4"
              strokeWidth={2.5}
              dot={{ r: 3.5, fill: '#06B6D4', strokeWidth: 1.5, stroke: '#FFFFFF' }}
              activeDot={{ r: 5, fill: '#06B6D4', stroke: '#CFFAFE', strokeWidth: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
