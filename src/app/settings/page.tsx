import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Application Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This area will allow EHS Admins to configure system settings, manage users and roles, define templates, and set up escalation rules using data from Firestore. Coming soon!</p>
      </CardContent>
    </Card>
  );
}
