import { createBrowserRouter, Navigate } from 'react-router';
import { DashboardLayout } from './components/DashboardLayout';
import { LoginPage } from './pages/LoginPage';
import { EmployeeDashboard } from './pages/EmployeeDashboard';
import { AddExpensePage } from './pages/AddExpensePage';
import { MyExpensesPage } from './pages/MyExpensesPage';
import { ManagerDashboard } from './pages/ManagerDashboard';
import { AdminPanel } from './pages/AdminPanel';
import { ExpenseDetailsPage } from './pages/ExpenseDetailsPage';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <EmployeeDashboard />,
      },
      {
        path: 'add-expense',
        element: <AddExpensePage />,
      },
      {
        path: 'my-expenses',
        element: <MyExpensesPage />,
      },
      {
        path: 'manager',
        element: <ManagerDashboard />,
      },
      {
        path: 'admin',
        element: <AdminPanel />,
      },
      {
        path: 'admin/users',
        element: <AdminPanel />,
      },
      {
        path: 'expense/:id',
        element: <ExpenseDetailsPage />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/login" replace />,
  },
]);
