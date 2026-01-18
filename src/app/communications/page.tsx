import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CommunicationsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Safety Communications Engine</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This module will streamline safety messaging. Users will be able to build, schedule, and archive communications for different cadences (daily, weekly, monthly), using templates that auto-populate with live data from Firestore. Coming soon!</p>
      </CardContent>
    </Card>
  );
}
