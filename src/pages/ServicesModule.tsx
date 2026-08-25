import React from 'react';
import { useApp } from '../context/AppContext';
import { ServicesDashboardPage } from '../components/services/ServicesDashboardPage';
import { NewServiceRequestPage } from '../components/services/NewServiceRequestPage';
import { ServiceDetailsPage } from '../components/services/ServiceDetailsPage';

export const ServicesModule: React.FC = () => {
  const { servicesSubView } = useApp();

  switch (servicesSubView) {
    case 'new-request':
      return <NewServiceRequestPage />;
    case 'details':
      return <ServiceDetailsPage />;
    case 'dashboard':
    default:
      return <ServicesDashboardPage />;
  }
};
