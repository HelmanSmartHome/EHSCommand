'use client';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  generateSafetySuggestionsAction,
} from '@/app/ai-assistant/actions';
import type { GenerateSafetySuggestionsOutput } from '@/ai/flows/generate-safety-suggestions';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  hazardDescription: z
    .string()
    .min(10, 'Please provide a detailed description.'),
});

type FormValues = z.infer<typeof formSchema>;

export function SafetySuggestionForm() {
  const [result, setResult] =
    useState<GenerateSafetySuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      hazardDescription: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setResult(null);
    const response = await generateSafetySuggestionsAction(data);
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
            name="hazardDescription"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Hazard Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe the hazard, including location, equipment, and potential harm..."
                    className="min-h-[200px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Get Suggestions
          </Button>
        </form>
      </Form>
      <div>
        {isLoading && (
          <div className="flex h-full items-center justify-center rounded-lg border border-dashed">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin" />
              <p>Generating suggestions...</p>
            </div>
          </div>
        )}
        {result && (
          <div className="space-y-4">
            <Card className="bg-secondary">
              <CardHeader>
                <CardTitle>Suggested Corrective Actions</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none whitespace-pre-wrap font-body">
                {result.correctiveActions}
              </CardContent>
            </Card>
            <Card className="bg-secondary">
              <CardHeader>
                <CardTitle>Suggested Critical Controls</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none whitespace-pre-wrap font-body">
                {result.criticalControls}
              </CardContent>
            </Card>
          </div>
        )}
        {!isLoading && !result && (
          <div className="flex h-full items-center justify-center rounded-lg border border-dashed">
            <div className="text-center text-muted-foreground">
                <p>Your generated suggestions will appear here.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
