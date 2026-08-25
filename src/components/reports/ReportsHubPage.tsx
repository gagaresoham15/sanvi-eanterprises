import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useApp } from '../../context/AppContext';
import {
  BarChart2,
  TrendingUp,
  Package,
  Building2,
  Wrench,
  UserCheck,
  CheckCircle2,
  AlertTriangle,
  Users,
  Award,
  RefreshCw,
  Clock,
  DollarSign,
  PieChart,
  TrendingDown,
  CreditCard,
  Boxes,
  AlertCircle,
  ArrowRightLeft,
  Truck,
  Calendar,
  FileBarChart2
} from 'lucide-react';

export const ReportsHubPage: React.FC = () => {
  const { reportConfigs, navigateToReport, navigateToFinancialDashboard } = useApp();

  const getReportIcon = (name: string) => {
    switch (name) {
      case 'Calendar': return <Calendar className="w-4 h-4" />;
      case 'BarChart2': return <BarChart2 className="w-4 h-4" />;
      case 'TrendingUp': return <TrendingUp className="w-4 h-4" />;
      case 'Package': return <Package className="w-4 h-4" />;
      case 'Building2': return <Building2 className="w-4 h-4" />;
      case 'Wrench': return <Wrench className="w-4 h-4" />;
      case 'UserCheck': return <UserCheck className="w-4 h-4" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-4 h-4" />;
      case 'AlertTriangle': return <AlertTriangle className="w-4 h-4" />;
      case 'Users': return <Users className="w-4 h-4" />;
      case 'Award': return <Award className="w-4 h-4" />;
      case 'RefreshCw': return <RefreshCw className="w-4 h-4" />;
      case 'Clock': return <Clock className="w-4 h-4" />;
      case 'DollarSign': return <DollarSign className="w-4 h-4" />;
      case 'PieChart': return <PieChart className="w-4 h-4" />;
      case 'TrendingDown': return <TrendingDown className="w-4 h-4" />;
      case 'CreditCard': return <CreditCard className="w-4 h-4" />;
      case 'Boxes': return <Boxes className="w-4 h-4" />;
      case 'AlertCircle': return <AlertCircle className="w-4 h-4" />;
      case 'ArrowRightLeft': return <ArrowRightLeft className="w-4 h-4" />;
      case 'Truck': return <Truck className="w-4 h-4" />;
      default: return <FileBarChart2 className="w-4 h-4" />;
    }
  };

  const suites: ('Sales' | 'Services' | 'Customers' | 'Employees' | 'Financial' | 'Stock')[] = [
    'Sales',
    'Services',
    'Customers',
    'Employees',
    'Financial',
    'Stock',
  ];

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Reports & Analytics Hub</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Access deep business intelligence across sales, technician SLA, financial margins & inventory
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={navigateToFinancialDashboard}
          leftIcon={<PieChart className="w-3.5 h-3.5" />}
        >
          Financial Dashboard
        </Button>
      </div>

      {/* 6 Report Suites Grid */}
      <div className="space-y-5">
        {suites.map((suite) => {
          const reportsInSuite = reportConfigs.filter((r) => r.suite === suite);
          return (
            <Card key={suite} className="p-4 sm:p-5">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-600" />
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">{suite} Reports</h3>
                </div>
                <span className="text-[11px] font-semibold text-slate-400">{reportsInSuite.length} Available</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
                {reportsInSuite.map((report) => (
                  <button
                    key={report.id}
                    type="button"
                    onClick={() => navigateToReport(report.id)}
                    className="p-3.5 rounded-xl border border-slate-200 hover:border-brand-300 hover:bg-blue-50/40 transition-all text-left group bg-slate-50/50 flex flex-col justify-between shadow-2xs hover:shadow-sm"
                  >
                    <div>
                      <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-brand-600 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform shadow-2xs">
                        {getReportIcon(report.iconName)}
                      </div>
                      <h4 className="text-xs font-bold text-slate-800 group-hover:text-brand-600 transition-colors leading-snug">
                        {report.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {report.description}
                      </p>
                    </div>

                    <span className="text-[10px] font-bold text-brand-600 mt-3 block group-hover:underline">
                      Generate Report →
                    </span>
                  </button>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
