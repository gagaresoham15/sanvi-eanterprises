import React from 'react';
import { useApp } from '../context/AppContext';
import { SalesListPage } from '../components/sales/SalesListPage';
import { CreateNewSalePage } from '../components/sales/CreateNewSalePage';
import { InvoiceDetailsView } from '../components/sales/InvoiceDetailsView';

export const SalesModule: React.FC = () => {
  const { salesSubView } = useApp();

  switch (salesSubView) {
    case 'create':
      return <CreateNewSalePage />;
    case 'invoice':
      return <InvoiceDetailsView />;
    case 'list':
    default:
      return <SalesListPage />;
  }
};
