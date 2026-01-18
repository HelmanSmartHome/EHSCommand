import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TrainingPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Training Compliance Dashboard</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This page will provide a comprehensive view of training compliance across the site. It will include a training matrix, role-based requirements, and detailed records for each employee from Firestore, along with tools for managing expirations and scheduling. Coming soon!</p>
      </CardContent>
    </Card>
  );
}
