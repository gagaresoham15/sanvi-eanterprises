import React from 'react';
import { useApp } from '../context/AppContext';
import { PurchaseListPage } from '../components/purchases/PurchaseListPage';
import { CreatePurchasePage } from '../components/purchases/CreatePurchasePage';

export const PurchasesModule: React.FC = () => {
  const { purchasesSubView } = useApp();

  switch (purchasesSubView) {
    case 'create':
      return <CreatePurchasePage />;
    case 'list':
    default:
      return <PurchaseListPage />;
  }
};
