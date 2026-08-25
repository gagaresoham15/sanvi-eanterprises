import React from 'react';
import { useApp } from '../context/AppContext';
import { StockOverviewPage } from '../components/stock/StockOverviewPage';
import { StockMovementPage } from '../components/stock/StockMovementPage';
import { StockTransferPage } from '../components/stock/StockTransferPage';

export const StockModule: React.FC = () => {
  const { stockSubView } = useApp();

  switch (stockSubView) {
    case 'movement':
      return <StockMovementPage />;
    case 'transfer':
      return <StockTransferPage />;
    case 'overview':
    default:
      return <StockOverviewPage />;
  }
};
