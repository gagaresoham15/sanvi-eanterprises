import React from 'react';
import { useApp } from '../context/AppContext';
import { ExpenseListPage } from '../components/expenses/ExpenseListPage';

export const ExpensesModule: React.FC = () => {
  const { expensesSubView } = useApp();

  switch (expensesSubView) {
    case 'list':
    default:
      return <ExpenseListPage />;
  }
};
