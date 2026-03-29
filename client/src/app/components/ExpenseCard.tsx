import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { StatusBadge } from './StatusBadge';
import { Calendar, DollarSign, User } from 'lucide-react';
import { Expense } from '../context/AppContext';
import { motion } from 'motion/react';

interface ExpenseCardProps {
  expense: Expense;
  onClick?: () => void;
}

export function ExpenseCard({ expense, onClick }: ExpenseCardProps) {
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
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
    >
      <Card 
        className="cursor-pointer hover:shadow-lg transition-shadow" 
        onClick={onClick}
      >
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold">{expense.description}</h4>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="w-3 h-3" />
                <span>{expense.employeeName}</span>
              </div>
            </div>
            <StatusBadge status={expense.status} />
          </div>

          <div className="grid grid-cols-3 gap-3 pt-3 border-t">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Amount</p>
              <p className="font-semibold text-sm">{formatCurrency(expense.amount)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Category</p>
              <Badge variant="outline" className="text-xs">{expense.category}</Badge>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Date</p>
              <p className="text-sm">{formatDate(expense.date)}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
