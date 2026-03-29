import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Calendar, DollarSign, FileText, User, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { StatusBadge } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';

export function ExpenseDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { expenses } = useApp();

  const expense = expenses.find(e => e._id === id);

  if (!expense) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <p className="text-muted-foreground">Expense not found</p>
            <Button onClick={() => navigate(-1)} className="mt-4">Go Back</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusIcon = () => {
    switch (expense.status) {
      case 'approved':
        return <CheckCircle2 className="w-5 h-5 text-success" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-destructive" />;
      default:
        return <Clock className="w-5 h-5 text-warning" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-semibold">Expense Details</h1>
          <p className="text-muted-foreground">Complete information about this expense</p>
        </div>
        <StatusBadge status={expense.status} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Expense Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Amount</p>
                  <p className="text-2xl font-semibold">{formatCurrency(expense.amount)}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Category</p>
                  <Badge variant="outline" className="mt-1 text-sm px-3 py-1">
                    {expense.category}
                  </Badge>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Expense Date
                  </p>
                  <p className="font-medium">{formatDate(expense.date)}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Submitted Date
                  </p>
                  <p className="font-medium">{formatDate(expense.submittedDate)}</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-1">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Employee
                </p>
                <p className="font-medium">{expense.employeeName}</p>
              </div>

              <Separator />

              <div className="space-y-1">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Description
                </p>
                <p className="text-sm leading-relaxed">{expense.description || 'No description provided'}</p>
              </div>

              {expense.comments && (
                <>
                  <Separator />
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Manager Comments</p>
                    <p className="text-sm leading-relaxed bg-accent/50 p-3 rounded-lg">
                      {expense.comments}
                    </p>
                  </div>
                </>
              )}

              {expense.rejectionReason && (
                <>
                  <Separator />
                  <div className="space-y-1">
                    <p className="text-sm text-destructive font-medium">Rejection Reason</p>
                    <p className="text-sm leading-relaxed bg-destructive/10 p-3 rounded-lg border border-destructive/20">
                      {expense.rejectionReason}
                    </p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {expense.receipt && (
            <Card>
              <CardHeader>
                <CardTitle>Receipt</CardTitle>
                <CardDescription>Attached receipt document</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed rounded-lg p-8 text-center">
                  <FileText className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                  <p className="font-medium mb-1">{expense.receipt}</p>
                  <p className="text-sm text-muted-foreground mb-4">Receipt document</p>
                  <a href={`http://localhost:5000${expense.receipt}`} download target="_blank" rel="noreferrer">
                    <Button variant="outline">Download Receipt</Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Approval Timeline</CardTitle>
              <CardDescription>Track the approval process</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-success flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-success-foreground" />
                    </div>
                    <div className="w-0.5 h-12 bg-border" />
                  </div>
                  <div className="flex-1 pb-8">
                    <p className="font-medium">Submitted</p>
                    <p className="text-sm text-muted-foreground">{formatDate(expense.submittedDate)}</p>
                    <p className="text-xs text-muted-foreground mt-1">by {expense.employeeName}</p>
                  </div>
                </div>

                {expense.status === 'approved' && (
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-success flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-success-foreground" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Approved</p>
                      <p className="text-sm text-muted-foreground">{expense.approvedDate && formatDate(expense.approvedDate)}</p>
                      <p className="text-xs text-muted-foreground mt-1">by {expense.approvedBy}</p>
                    </div>
                  </div>
                )}

                {expense.status === 'rejected' && (
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-destructive flex items-center justify-center">
                        <XCircle className="w-4 h-4 text-destructive-foreground" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Rejected</p>
                      <p className="text-sm text-muted-foreground">{expense.approvedDate && formatDate(expense.approvedDate)}</p>
                      <p className="text-xs text-muted-foreground mt-1">by {expense.approvedBy}</p>
                    </div>
                  </div>
                )}

                {expense.status === 'pending' && (
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-warning flex items-center justify-center animate-pulse">
                        <Clock className="w-4 h-4 text-warning-foreground" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Pending Review</p>
                      <p className="text-sm text-muted-foreground">Awaiting manager approval</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-accent/50 border-accent">
            <CardHeader>
              <CardTitle className="text-base">Need Help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="text-muted-foreground">
                If you have questions about this expense, contact your manager or the finance team.
              </p>
              <Button variant="outline" className="w-full">Contact Support</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
