import { Badge } from './ui/badge';
import { ExpenseStatus } from '../context/AppContext';

interface StatusBadgeProps {
  status: ExpenseStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    pending: {
      label: 'Pending',
      className: 'bg-warning/10 text-warning border-warning/20 hover:bg-warning/20',
    },
    approved: {
      label: 'Approved',
      className: 'bg-success/10 text-success border-success/20 hover:bg-success/20',
    },
    rejected: {
      label: 'Rejected',
      className: 'bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20',
    },
  };

  const config = statusConfig[status];

  return (
    <Badge variant="outline" className={config.className}>
      {config.label}
    </Badge>
  );
}
