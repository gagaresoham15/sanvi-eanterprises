import React from 'react';
import { useApp } from '../context/AppContext';
import { getKpiMetrics } from '../data/mockData';
import { KpiCard } from '../components/ui/KpiCard';
import { Button } from '../components/ui/Button';
import { DatePicker } from '../components/ui/DatePicker';
import { SalesOverviewChart } from '../components/dashboard/SalesOverviewChart';
import { BranchPerformanceChart } from '../components/dashboard/BranchPerformanceChart';
import { ExpenseAndActivitySection } from '../components/dashboard/ExpenseAndActivitySection';
import { PendingPaymentsTable } from '../components/dashboard/PendingPaymentsTable';
import { PendingServicesTable } from '../components/dashboard/PendingServicesTable';
import { LowStockTable } from '../components/dashboard/LowStockTable';
import { Download, LayoutGrid, PieChart } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const {
    selectedBranch,
    dateRange,
    setDateRange,
    setIsExportModalOpen,
    dashboardViewMode,
    setDashboardViewMode,
    setSelectedPayment,
    setSelectedService,
    setSelectedStockItem,
    payments,
    services,
    stockItems,
  } = useApp();

  const kpis = getKpiMetrics(selectedBranch);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Action / Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 sm:p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-600 animate-pulse" />
          <span className="text-xs sm:text-sm font-bold text-slate-800">
            Real-time Operations Pulse
          </span>
          <span className="text-[11px] text-slate-400 font-medium hidden md:inline">
            (Auto-synced with IoT service logs & POS terminals)
          </span>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
          {/* View Toggle */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
            <button
              type="button"
              onClick={() => setDashboardViewMode('standard')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-all ${
                dashboardViewMode === 'standard'
                  ? 'bg-white text-brand-600 shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Standard</span>
            </button>
            <button
              type="button"
              onClick={() => setDashboardViewMode('detailed')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-all ${
                dashboardViewMode === 'detailed'
                  ? 'bg-white text-brand-600 shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <PieChart className="w-3.5 h-3.5" />
              <span>Analytics</span>
            </button>
          </div>

          {/* Date Range Selector */}
          <DatePicker value={dateRange} onChange={setDateRange} />

          {/* Export Report Action */}
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsExportModalOpen(true)}
            leftIcon={<Download className="w-3.5 h-3.5" />}
            className="shadow-sm"
          >
            Export Report
          </Button>
        </div>
      </div>

      {/* 7 KPI Cards Grid */}
      <section aria-label="Key Performance Indicators">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-2.5 sm:gap-3">
          {kpis.map((metric) => {
            const handleKpiClick = () => {
              if (metric.id === '5' && payments.length > 0) {
                setSelectedPayment(payments[0]);
              } else if (metric.id === '6' && services.length > 0) {
                setSelectedService(services[0]);
              } else if (metric.id === '7' && stockItems.length > 0) {
                setSelectedStockItem(stockItems[0]);
              }
            };

            return (
              <KpiCard
                key={metric.id}
                metric={metric}
                onClick={handleKpiClick}
                className="animate-in fade-in zoom-in-95 duration-200"
              />
            );
          })}
        </div>
      </section>

      {/* Main Charts Section (Side-by-Side on Desktop) */}
      <section aria-label="Performance Charts" className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        <SalesOverviewChart />
        <BranchPerformanceChart />
      </section>

      {/* Alternate Analytics Section (Expense Breakdown & Recent Activities) */}
      {dashboardViewMode === 'detailed' && (
        <section aria-label="Detailed Analytics" className="animate-in fade-in duration-300">
          <ExpenseAndActivitySection />
        </section>
      )}

      {/* 3 Operational Tables Section (Pending Payments, Pending Services, Low Stock Items) - Stacked vertically */}
      <section aria-label="Operational Data Tables" className="space-y-6">
        <PendingPaymentsTable />
        <PendingServicesTable />
        <LowStockTable />
      </section>
    </div>
  );
};
