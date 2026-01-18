'use client';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { summarizeSafetyPerformanceAction } from '@/app/ai-assistant/actions';
import type { SummarizeSafetyPerformanceOutput } from '@/ai/flows/summarize-safety-performance';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  period: z.enum(['weekly', 'monthly']),
  observationsCount: z.coerce.number().min(0),
  nearMissesCount: z.coerce.number().min(0),
  recognitionCount: z.coerce.number().min(0),
  actionClosureRate: z.coerce.number().min(0).max(100),
  trainingComplianceRate: z.coerce.number().min(0).max(100),
  sifpEventsCount: z.coerce.number().min(0),
});

type FormValues = z.infer<typeof formSchema>;

export function PerformanceSummaryForm() {
  const [result, setResult] =
    useState<SummarizeSafetyPerformanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      period: 'weekly',
      observationsCount: 0,
      nearMissesCount: 0,
      recognitionCount: 0,
      actionClosureRate: 0,
      trainingComplianceRate: 0,
      sifpEventsCount: 0,
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setResult(null);
    const response = await summarizeSafetyPerformanceAction(data);
    if ('error' in response) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: response.error,
      });
    } else {
      setResult(response);
    }
    setIsLoading(false);
  };

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="period"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Period</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a period" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="observationsCount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Observations</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="nearMissesCount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Near Misses</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="recognitionCount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Recognitions</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sifpEventsCount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>SIFp Events</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="actionClosureRate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Action Closure %</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="trainingComplianceRate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Training Compliance %</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Summarize
          </Button>
        </form>
      </Form>
      <div>
        {isLoading && (
          <div className="flex h-full items-center justify-center rounded-lg border border-dashed">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin" />
              <p>Summarizing performance data...</p>
            </div>
          </div>
        )}
        {result && (
          <Card className="bg-secondary">
            <CardHeader>
              <CardTitle>Performance Summary</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none whitespace-pre-wrap font-body">
              {result.summary}
            </CardContent>
          </Card>
        )}
        {!isLoading && !result && (
          <div className="flex h-full items-center justify-center rounded-lg border border-dashed">
            <div className="text-center text-muted-foreground">
                <p>Your generated summary will appear here.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
