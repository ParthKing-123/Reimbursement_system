import { Link, useLocation } from 'react-router';
import { 
  LayoutDashboard, 
  Plus, 
  FileText, 
  Users, 
  Settings,
  Wallet,
  CheckSquare,
  Menu
} from 'lucide-react';
import { cn } from './ui/utils';
import { useApp } from '../context/AppContext';
import { useState } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';

export function AppSidebar() {
  const location = useLocation();
  const { user } = useApp();
  const [open, setOpen] = useState(false);

  const employeeLinks = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/add-expense', icon: Plus, label: 'Add Expense' },
    { to: '/my-expenses', icon: FileText, label: 'My Expenses' },
  ];

  const managerLinks = [
    { to: '/manager', icon: CheckSquare, label: 'Approvals' },
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  ];

  const adminLinks = [
    { to: '/admin', icon: Settings, label: 'Admin Panel' },
    { to: '/admin/users', icon: Users, label: 'User Management' },
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  ];

  const links = user?.role === 'admin' 
    ? adminLinks 
    : user?.role === 'manager'
    ? managerLinks
    : employeeLinks;

  const SidebarContent = () => (
    <>
      <div className="p-6 border-b border-sidebar-border">
        <Link to="/dashboard" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <div className="p-2 bg-primary rounded-lg">
            <Wallet className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-semibold">ReimburseHub</h1>
            <p className="text-xs text-muted-foreground">Expense Management</p>
          </div>
        </Link>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.to;
          
          return (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );

  return (
    <>
      {/* Mobile Sidebar */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild className="md:hidden">
          <Button variant="ghost" size="icon" className="absolute top-4 left-4 z-50 md:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64">
          <div className="h-full flex flex-col bg-sidebar">
            <SidebarContent />
          </div>
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex w-64 border-r border-sidebar-border bg-sidebar h-screen flex-col">
        <SidebarContent />
      </div>
    </>
  );
}