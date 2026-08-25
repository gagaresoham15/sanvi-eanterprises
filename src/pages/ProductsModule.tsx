import React from 'react';
import { useApp } from '../context/AppContext';
import { ProductListPage } from '../components/products/ProductListPage';

export const ProductsModule: React.FC = () => {
  const { productsSubView } = useApp();

  switch (productsSubView) {
    case 'list':
    default:
      return <ProductListPage />;
  }
};
