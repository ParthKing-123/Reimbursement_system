import { Navigate, Outlet } from 'react-router';
import { AppSidebar } from './AppSidebar';
import { AppNavbar } from './AppNavbar';
import { useApp } from '../context/AppContext';

import { useEffect } from 'react';
export function DashboardLayout() {
  const { user, fetchExpenses } = useApp();

  useEffect(() => {
    if (user) {
      fetchExpenses();
    }
  }, [user]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AppNavbar />
        <main className="flex-1 overflow-y-auto bg-background p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
