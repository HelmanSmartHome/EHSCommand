import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ExportPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Export & VelocityEHS Integration</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This page will provide options to export data from Firestore to CSV/Excel and generate summaries formatted for easy import into VelocityEHS. Future integrations via API will also be managed from here. Coming soon!</p>
      </CardContent>
    </Card>
  );
}
