import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { mockBranchPerformanceData } from '../../data/mockData';
import { formatCurrency } from '../../utils/cn';

export const BranchPerformanceChart: React.FC = () => {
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
          <CardTitle>Branch Performance</CardTitle>
          <CardDescription>Comparative metrics between Mumbai & Pune hubs</CardDescription>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-sm bg-brand-600 inline-block" />
            <span className="font-medium text-[11px]">Branch 1</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-sm bg-purpleAccent-600 inline-block" />
            <span className="font-medium text-[11px]">Branch 2</span>
          </div>
        </div>
      </div>

      <div className="w-full h-72 sm:h-80 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={mockBranchPerformanceData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            barGap={6}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            <XAxis
              dataKey="metric"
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
            <Bar
              name="Branch 1"
              dataKey="branch1"
              fill="#2563EB"
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
            />
            <Bar
              name="Branch 2"
              dataKey="branch2"
              fill="#7C3AED"
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
