import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import StatCard from '@/components/dashboard/stat-card';
import {
  ShieldAlert,
  Users,
  AlertTriangle,
} from 'lucide-react';
import TrainingComplianceChart from '@/components/dashboard/training-compliance-chart';

export default function TeamView() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Team Overdue"
          value="4"
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="Failed CCVs"
          value="1"
          icon={ShieldAlert}
          variant="warning"
        />
        <StatCard
          title="Team Compliance"
          value="88%"
          icon={Users}
          progress={88}
        />
         <StatCard
          title="Near Misses"
          value="3"
          icon={AlertTriangle}
          variant="default"
        />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Team's Open Actions</CardTitle>
            <CardDescription>
              All open and overdue actions for your teams. (Coming Soon)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
              <h3 className="text-lg font-semibold">Team Actions Unavailable</h3>
              <p className="text-sm text-muted-foreground">
                A full table of your team's actions from Firestore will be implemented here.
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Training Compliance</CardTitle>
            <CardDescription>
              Training completion rates by role.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TrainingComplianceChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
