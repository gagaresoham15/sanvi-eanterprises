import React from 'react';
import { useApp } from '../context/AppContext';
import { ReportsHubPage } from '../components/reports/ReportsHubPage';
import { ReportDetailView } from '../components/reports/ReportDetailView';
import { FinancialDashboardPage } from '../components/financial/FinancialDashboardPage';

export const ReportsModule: React.FC = () => {
  const { reportsSubView } = useApp();

  switch (reportsSubView) {
    case 'financial-dashboard':
      return <FinancialDashboardPage />;
    case 'detail':
      return <ReportDetailView />;
    case 'hub':
    default:
      return <ReportsHubPage />;
  }
};
