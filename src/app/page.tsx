'use client';
import { useState, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import StatCard from '@/components/dashboard/stat-card';
import {
  ShieldAlert,
  ListTodo,
  AlertTriangle,
  CalendarClock,
} from 'lucide-react';
import ActionsTable from '@/components/dashboard/actions-table';
import TeamView from '@/components/dashboard/team-view';
import { useUser, useCollection, useFirestore } from '@/firebase';
import type { ActionItem, UserProfile } from '@/lib/types';
import { collection, query, where } from 'firebase/firestore';
import { isAfter, parseISO, differenceInDays } from 'date-fns';

export default function Dashboard() {
  const { user } = useUser();
  const firestore = useFirestore();

  const userActionItemsQuery = useMemo(() => {
    if (!firestore || !user?.uid) return null;
    return query(collection(firestore, 'actionItems'), where('ownerId', '==', user.uid));
  }, [firestore, user]);

  const { data: actionItems, loading: loadingActions } = useCollection<ActionItem>(userActionItemsQuery);

  const usersQuery = useMemo(() => {
    if (!firestore) return null;
    return collection(firestore, 'users');
  }, [firestore]);

  const { data: users, loading: loadingUsers } = useCollection<UserProfile>(usersQuery);

  const now = new Date();

  const myOpenActions = useMemo(() => actionItems?.filter(item => item.status !== 'Closed') || [], [actionItems]);

  const overdueCount = useMemo(() => 
    myOpenActions.filter(item => isAfter(now, parseISO(item.dueDate))).length,
    [myOpenActions, now]
  );
  
  const dueThisWeekCount = useMemo(() =>
    myOpenActions.filter(item => {
      const diff = differenceInDays(parseISO(item.dueDate), now);
      return diff >= 0 && diff <= 7;
    }).length,
    [myOpenActions, now]
  );
  
  const sifpCount = useMemo(() => myOpenActions.filter(item => item.sifp).length, [myOpenActions]);

  return (
    <div className="flex-1 space-y-4">
      <Tabs defaultValue="my-work" className="space-y-4">
        <TabsList>
          <TabsTrigger value="my-work">My Work</TabsTrigger>
          <TabsTrigger value="team-view">Team View</TabsTrigger>
        </TabsList>
        <TabsContent value="my-work" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Overdue Actions"
              value={overdueCount.toString()}
              icon={AlertTriangle}
              variant="destructive"
            />
            <StatCard
              title="Due This Week"
              value={dueThisWeekCount.toString()}
              icon={CalendarClock}
              variant="warning"
            />
            <StatCard
              title="SIFp Actions"
              value={sifpCount.toString()}
              icon={ShieldAlert}
              variant="warning"
            />
            <StatCard
              title="Trainings Expiring"
              value="5" // Placeholder
              icon={ListTodo}
              variant="default"
            />
          </div>
          <div className="grid gap-4">
            <Card>
              <CardHeader>
                <CardTitle>My Pending Actions</CardTitle>
                <CardDescription>
                  A list of corrective actions assigned to you.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ActionsTable actionItems={actionItems || []} users={users || []} isLoading={loadingActions || loadingUsers} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="team-view" className="space-y-4">
          <TeamView />
        </TabsContent>
      </Tabs>
    </div>
  );
}
