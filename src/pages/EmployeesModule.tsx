import React from 'react';
import { useApp } from '../context/AppContext';
import { EmployeeListPage } from '../components/employees/EmployeeListPage';
import { EmployeeDetailsPage } from '../components/employees/EmployeeDetailsPage';

export const EmployeesModule: React.FC = () => {
  const { employeesSubView } = useApp();

  switch (employeesSubView) {
    case 'details':
      return <EmployeeDetailsPage />;
    case 'list':
    default:
      return <EmployeeListPage />;
  }
};
