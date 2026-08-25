import React from 'react';
import { useApp } from '../context/AppContext';
import { SparePartsListPage } from '../components/spareParts/SparePartsListPage';
import { SparePartsUsagePage } from '../components/spareParts/SparePartsUsagePage';

export const SparePartsModule: React.FC = () => {
  const { sparePartsSubView } = useApp();

  switch (sparePartsSubView) {
    case 'usage':
      return <SparePartsUsagePage />;
    case 'list':
    default:
      return <SparePartsListPage />;
  }
};
