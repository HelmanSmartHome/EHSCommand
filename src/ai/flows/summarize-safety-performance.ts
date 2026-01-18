'use server';

/**
 * @fileOverview A flow to summarize weekly/monthly safety performance data for EHS Engineers.
 *
 * - summarizeSafetyPerformance - A function that summarizes safety performance data.
 * - SummarizeSafetyPerformanceInput - The input type for the summarizeSafetyPerformance function.
 * - SummarizeSafetyPerformanceOutput - The return type for the summarizeSafetyPerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeSafetyPerformanceInputSchema = z.object({
  period: z.enum(['weekly', 'monthly']).describe('The period for which to summarize safety performance data.'),
  observationsCount: z.number().describe('The number of observations recorded during the period.'),
  nearMissesCount: z.number().describe('The number of near misses reported during the period.'),
  recognitionCount: z.number().describe('The number of recognition events during the period.'),
  actionClosureRate: z.number().describe('The percentage of actions closed during the period.'),
  trainingComplianceRate: z.number().describe('The overall training compliance rate during the period.'),
  sifpEventsCount: z.number().describe('The number of SIFp (Serious Injury/Fatality Potential) events recorded.'),
});
export type SummarizeSafetyPerformanceInput = z.infer<typeof SummarizeSafetyPerformanceInputSchema>;

const SummarizeSafetyPerformanceOutputSchema = z.object({
  summary: z.string().describe('A summary of the safety performance data for the specified period.'),
});
export type SummarizeSafetyPerformanceOutput = z.infer<typeof SummarizeSafetyPerformanceOutputSchema>;

export async function summarizeSafetyPerformance(input: SummarizeSafetyPerformanceInput): Promise<SummarizeSafetyPerformanceOutput> {
  return summarizeSafetyPerformanceFlow(input);
}

const summarizeSafetyPerformancePrompt = ai.definePrompt({
  name: 'summarizeSafetyPerformancePrompt',
  input: {schema: SummarizeSafetyPerformanceInputSchema},
  output: {schema: SummarizeSafetyPerformanceOutputSchema},
  prompt: `You are an experienced EHS professional summarizing safety performance data.

  Provide a concise summary of the following safety performance data for the {{{period}}} period, highlighting key trends, areas of concern, and successes. Use the data provided to identify areas needing improvement and suggest potential actions.

  Observations: {{{observationsCount}}}
  Near Misses: {{{nearMissesCount}}}
  Recognition Events: {{{recognitionCount}}}
  Action Closure Rate: {{{actionClosureRate}}}%
  Training Compliance Rate: {{{trainingComplianceRate}}}%
  SIFp Events: {{{sifpEventsCount}}}
  `,
});

const summarizeSafetyPerformanceFlow = ai.defineFlow(
  {
    name: 'summarizeSafetyPerformanceFlow',
    inputSchema: SummarizeSafetyPerformanceInputSchema,
    outputSchema: SummarizeSafetyPerformanceOutputSchema,
  },
  async input => {
    const {output} = await summarizeSafetyPerformancePrompt(input);
    return output!;
  }
);
