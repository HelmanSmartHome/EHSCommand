'use client';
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
import TrainingComplianceChart from '@/components/dashboard/training-compliance-chart';
import TeamView from '@/components/dashboard/team-view';

export default function Dashboard() {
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
              value="12"
              icon={AlertTriangle}
              variant="destructive"
            />
            <StatCard
              title="Due This Week"
              value="8"
              icon={CalendarClock}
              variant="warning"
            />
            <StatCard
              title="SIFp Actions"
              value="3"
              icon={ShieldAlert}
              variant="warning"
            />
            <StatCard
              title="Trainings Expiring"
              value="5"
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
                <ActionsTable myActionsOnly={true} />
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
