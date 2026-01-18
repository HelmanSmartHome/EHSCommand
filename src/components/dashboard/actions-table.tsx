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
import { actionItems, users } from '@/lib/data';
import type { ActionItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format, formatDistanceToNow } from 'date-fns';

const priorityVariant: Record<ActionItem['priority'], 'destructive' | 'secondary' | 'outline'> = {
  High: 'destructive',
  Medium: 'secondary',
  Low: 'outline',
};

const statusVariant: Record<ActionItem['status'], 'destructive' | 'secondary' | 'default' | 'outline'> = {
    'Overdue': 'destructive',
    'In Progress': 'secondary',
    'Open': 'default',
    'Closed': 'outline'
}


export default function ActionsTable({ myActionsOnly = false }: { myActionsOnly?: boolean }) {
  const items = myActionsOnly
    ? actionItems.filter((item) => item.owner.id === users[0].id)
    : actionItems;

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
        {items.map((item) => (
          <TableRow key={item.id}>
            <TableCell>
              <div className="font-medium">{item.description}</div>
              {item.sifp && <Badge variant="outline" className="mt-1 bg-amber-100 text-amber-800 border-amber-300">SIFp</Badge>}
            </TableCell>
            <TableCell className="hidden sm:table-cell">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarFallback>{item.owner.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{item.owner.name}</span>
              </div>
            </TableCell>
            <TableCell className="hidden md:table-cell">
              <Badge variant={priorityVariant[item.priority]}>{item.priority}</Badge>
            </TableCell>
             <TableCell className="hidden lg:table-cell">
              {item.area}
            </TableCell>
            <TableCell>
                 <Badge variant={statusVariant[item.status]}>{item.status}</Badge>
            </TableCell>
            <TableCell className={cn("text-right", item.status === 'Overdue' && 'text-destructive')}>
              {formatDistanceToNow(new Date(item.dueDate), { addSuffix: true })}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
