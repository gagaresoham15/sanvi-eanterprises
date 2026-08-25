import React from 'react';
import { useApp } from '../context/AppContext';
import { SupplierListPage } from '../components/suppliers/SupplierListPage';
import { SupplierDetailsPage } from '../components/suppliers/SupplierDetailsPage';

export const SuppliersModule: React.FC = () => {
  const { suppliersSubView } = useApp();

  switch (suppliersSubView) {
    case 'details':
      return <SupplierDetailsPage />;
    case 'list':
    default:
      return <SupplierListPage />;
  }
};
