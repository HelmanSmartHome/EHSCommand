import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import type { ActionItem, UserProfile } from '@/lib/types';
import { cn } from '@/lib/utils';
import { formatDistanceToNow, isAfter, parseISO } from 'date-fns';

const priorityVariant: Record<ActionItem['priority'], 'destructive' | 'secondary' | 'outline'> = {
  High: 'destructive',
  Medium: 'secondary',
  Low: 'outline',
};

const getStatus = (item: ActionItem): { status: 'Overdue' | ActionItem['status'], variant: 'destructive' | 'secondary' | 'default' | 'outline' } => {
  if (item.status !== 'Closed' && isAfter(new Date(), parseISO(item.dueDate))) {
    return { status: 'Overdue', variant: 'destructive' };
  }
  const variantMap: Record<ActionItem['status'], 'destructive' | 'secondary' | 'default' | 'outline'> = {
    'In Progress': 'secondary',
    'Open': 'default',
    'Closed': 'outline',
    'Overdue': 'destructive' // This case is handled above, but for completeness
  };
  return { status: item.status, variant: variantMap[item.status] };
}

interface ActionsTableProps {
  actionItems: ActionItem[];
  users: UserProfile[];
  isLoading: boolean;
}

export default function ActionsTable({ actionItems, users, isLoading }: ActionsTableProps) {

  const userMap = new Map(users.map(u => [u.uid, u]));

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center space-x-4">
            <div className="space-y-2 flex-grow">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/4" />
            </div>
            <Skeleton className="h-8 w-24" />
          </div>
        ))}
      </div>
    );
  }

  if (actionItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
        <h3 className="text-lg font-semibold">No Actions Found</h3>
        <p className="text-sm text-muted-foreground">
          You have no pending actions. Use "Quick Capture" to create one.
        </p>
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Description</TableHead>
          <TableHead className="hidden sm:table-cell">Owner</TableHead>
          <TableHead className="hidden md:table-cell">Priority</TableHead>
          <TableHead className="hidden lg:table-cell">Area</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Due</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {actionItems.map((item) => {
          const owner = userMap.get(item.ownerId);
          const { status, variant } = getStatus(item);
          return (
            <TableRow key={item.id}>
              <TableCell>
                <div className="font-medium">{item.description}</div>
                {item.sifp && <Badge variant="warning" className="mt-1">SIFp</Badge>}
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                {owner ? (
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                       {owner.avatarUrl && <AvatarImage src={owner.avatarUrl} alt={owner.name} />}
                      <AvatarFallback>{owner.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{owner.name}</span>
                  </div>
                ) : (
                  <Skeleton className="h-6 w-24" />
                )}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <Badge variant={priorityVariant[item.priority]}>{item.priority}</Badge>
              </TableCell>
               <TableCell className="hidden lg:table-cell">
                {item.area}
              </TableCell>
              <TableCell>
                   <Badge variant={variant}>{status}</Badge>
              </TableCell>
              <TableCell className={cn("text-right", status === 'Overdue' && 'text-destructive')}>
                {formatDistanceToNow(new Date(item.dueDate), { addSuffix: true })}
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  );
}
