import { useState } from 'react';
import { CheckCircle, XCircle, Clock, DollarSign, MessageSquare } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { StatCard } from '../components/StatCard';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';
import { Link } from 'react-router';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function ManagerDashboard() {
  const { expenses, updateExpenseStatus, user } = useApp();
  const [selectedExpense, setSelectedExpense] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<'approve' | 'reject'>('approve');
  const [comments, setComments] = useState('');

  const pendingExpenses = expenses.filter(e => e.status === 'pending');
  const totalPendingAmount = pendingExpenses.reduce((sum, e) => sum + e.amount, 0);

  // Global Chart data mapping
  const monthlyData = expenses.reduce((acc, expense) => {
    const date = new Date(expense.date);
    if (isNaN(date.getTime())) return acc;
    
    const month = date.toLocaleString('default', { month: 'short' });
    if (!acc[month]) {
      acc[month] = { approved: 0, pending: 0, rejected: 0 };
    }
    if(expense.status === 'approved') acc[month].approved += expense.amount;
    if(expense.status === 'pending') acc[month].pending += expense.amount;
    if(expense.status === 'rejected') acc[month].rejected += expense.amount;
    return acc;
  }, {} as Record<string, {approved: number; pending: number; rejected: number}>);

  const chartData = Object.keys(monthlyData).map(month => ({
    month,
    approved: monthlyData[month].approved,
    pending: monthlyData[month].pending,
  })).sort((a, b) => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months.indexOf(a.month) - months.indexOf(b.month);
  });

  const handleAction = (expenseId: string, action: 'approve' | 'reject') => {
    setSelectedExpense(expenseId);
    setActionType(action);
    setIsDialogOpen(true);
  };

  const confirmAction = () => {
    if (selectedExpense) {
      updateExpenseStatus(
        selectedExpense,
        actionType === 'approve' ? 'approved' : 'rejected',
        user?.name,
        comments
      );
      toast.success(
        actionType === 'approve' 
          ? 'Expense approved successfully!' 
          : 'Expense rejected'
      );
      setIsDialogOpen(false);
      setComments('');
      setSelectedExpense(null);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Manager Approvals</h1>
        <p className="text-muted-foreground">Review and approve pending expense requests</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Pending Approvals"
          value={pendingExpenses.length}
          icon={Clock}
          color="warning"
        />
        <StatCard
          title="Total Pending Amount"
          value={formatCurrency(totalPendingAmount)}
          icon={DollarSign}
          color="primary"
        />
        <StatCard
          title="Avg. Processing Time"
          value="2.5 days"
          icon={CheckCircle}
          color="success"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>System Expense Trends</CardTitle>
          <CardDescription>Aggregate view of approved vs pending expenses by month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorApproved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--success))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--success))" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--warning))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--warning))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="approved" 
                  stackId="1"
                  stroke="hsl(var(--success))" 
                  fill="url(#colorApproved)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="pending" 
                  stackId="2"
                  stroke="hsl(var(--warning))" 
                  fill="url(#colorPending)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {pendingExpenses.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <CheckCircle className="w-16 h-16 text-success mb-4" />
            <h3 className="text-xl font-semibold mb-2">All caught up!</h3>
            <p className="text-muted-foreground">No pending approvals at the moment.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {pendingExpenses.map((expense) => (
            <Card key={expense._id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-6">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <DollarSign className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{expense.employeeName}</h3>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Amount</p>
                        <p className="font-semibold text-lg">{formatCurrency(expense.amount)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Category</p>
                        <Badge variant="outline">{expense.category}</Badge>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Expense Date</p>
                        <p className="text-sm">{formatDate(expense.date)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Submitted</p>
                        <p className="text-sm">{formatDate(expense.submittedDate)}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Description</p>
                      <p className="text-sm">{expense.description}</p>
                    </div>

                    {expense.receipt && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MessageSquare className="w-4 h-4" />
                        Receipt attached: {expense.receipt}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <Button
                      onClick={() => handleAction(expense._id, 'approve')}
                      className="gap-2 bg-success hover:bg-success/90 text-success-foreground"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </Button>
                    <Button
                      onClick={() => handleAction(expense._id, 'reject')}
                      variant="destructive"
                      className="gap-2"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </Button>
                    <Link to={`/expense/${expense._id}`}>
                      <Button variant="outline" className="w-full">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionType === 'approve' ? 'Approve' : 'Reject'} Expense
            </DialogTitle>
            <DialogDescription>
              {actionType === 'approve' 
                ? 'Add any comments or notes for this approval.' 
                : 'Please provide a reason for rejection.'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="comments">Comments {actionType === 'reject' && <span className="text-destructive">*</span>}</Label>
              <Textarea
                id="comments"
                placeholder={actionType === 'approve' ? 'Optional comments...' : 'Please explain why this expense is being rejected...'}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={4}
                className="resize-none"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={confirmAction}
              className={actionType === 'approve' ? 'bg-success hover:bg-success/90' : ''}
              variant={actionType === 'reject' ? 'destructive' : 'default'}
            >
              Confirm {actionType === 'approve' ? 'Approval' : 'Rejection'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
