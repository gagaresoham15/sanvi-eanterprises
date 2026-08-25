import React from 'react';
import { useApp } from '../context/AppContext';
import { TechnicianListPage } from '../components/technicians/TechnicianListPage';
import { TechnicianDetailsPage } from '../components/technicians/TechnicianDetailsPage';

export const TechniciansModule: React.FC = () => {
  const { techniciansSubView } = useApp();

  switch (techniciansSubView) {
    case 'details':
      return <TechnicianDetailsPage />;
    case 'list':
    default:
      return <TechnicianListPage />;
  }
};
