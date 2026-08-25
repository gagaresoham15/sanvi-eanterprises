import React from 'react';
import { useApp } from '../context/AppContext';
import { CustomerListPage } from '../components/customers/CustomerListPage';
import { CustomerDetailsPage } from '../components/customers/CustomerDetailsPage';

export const CustomersModule: React.FC = () => {
  const { customersSubView } = useApp();

  switch (customersSubView) {
    case 'details':
      return <CustomerDetailsPage />;
    case 'list':
    default:
      return <CustomerListPage />;
  }
};
