import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ToolboxTalkForm } from '@/components/ai/toolbox-talk-form';
import { PerformanceSummaryForm } from '@/components/ai/performance-summary-form';
import { SafetySuggestionForm } from '@/components/ai/safety-suggestion-form';

export default function AiAssistantPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">AI Assistant</h1>
        <p className="text-muted-foreground">
          Leverage AI to streamline your EHS tasks.
        </p>
      </div>
      <Tabs defaultValue="toolbox-talk" className="w-full">
        <TabsList className="grid w-full grid-cols-1 md:grid-cols-3">
          <TabsTrigger value="toolbox-talk">Toolbox Talk Generator</TabsTrigger>
          <TabsTrigger value="performance-summary">
            Performance Summarizer
          </TabsTrigger>
          <TabsTrigger value="safety-suggestion">
            Suggestion Generator
          </TabsTrigger>
        </TabsList>
        <TabsContent value="toolbox-talk">
          <Card>
            <CardHeader>
              <CardTitle>Toolbox Talk Generator</CardTitle>
              <CardDescription>
                Generate a custom toolbox talk on any safety topic.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ToolboxTalkForm />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="performance-summary">
          <Card>
            <CardHeader>
              <CardTitle>Performance Summarizer</CardTitle>
              <CardDescription>
                Enter your key metrics to generate a concise performance summary.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PerformanceSummaryForm />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="safety-suggestion">
          <Card>
            <CardHeader>
              <CardTitle>Safety Suggestion Generator</CardTitle>
              <CardDescription>
                Describe a hazard to get AI-powered corrective actions and
                critical controls.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SafetySuggestionForm />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
