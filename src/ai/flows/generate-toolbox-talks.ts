'use server';

/**
 * @fileOverview A toolbox talk generation AI agent.
 *
 * - generateToolboxTalk - A function that generates a toolbox talk.
 * - GenerateToolboxTalkInput - The input type for the generateToolboxTalk function.
 * - GenerateToolboxTalkOutput - The return type for the generateToolboxTalk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateToolboxTalkInputSchema = z.object({
  topic: z.string().describe('The safety topic for the toolbox talk.'),
  targetAudience: z
    .string()
    .optional()
    .describe('The target audience for the toolbox talk (e.g., forklift operators, dock workers).'),
  durationMinutes: z
    .number()
    .optional()
    .describe('The desired duration of the toolbox talk in minutes.'),
  additionalContext: z.string().optional().describe('Any additional context or specific points to cover.'),
});
export type GenerateToolboxTalkInput = z.infer<typeof GenerateToolboxTalkInputSchema>;

const GenerateToolboxTalkOutputSchema = z.object({
  title: z.string().describe('The title of the toolbox talk.'),
  content: z.string().describe('The content of the toolbox talk.'),
});
export type GenerateToolboxTalkOutput = z.infer<typeof GenerateToolboxTalkOutputSchema>;

export async function generateToolboxTalk(input: GenerateToolboxTalkInput): Promise<GenerateToolboxTalkOutput> {
  return generateToolboxTalkFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateToolboxTalkPrompt',
  input: {schema: GenerateToolboxTalkInputSchema},
  output: {schema: GenerateToolboxTalkOutputSchema},
  prompt: `You are an experienced safety professional who creates engaging and informative toolbox talks.

  Topic: {{topic}}
  {{#if targetAudience}}Target Audience: {{targetAudience}}{{/if}}
  {{#if durationMinutes}}Desired Duration: {{durationMinutes}} minutes{{/if}}
  {{#if additionalContext}}Additional Context: {{additionalContext}}{{/if}}

  Generate a toolbox talk on the given topic, tailored to the target audience and desired duration, covering all specified points.

  Toolbox Talk:`,
});

const generateToolboxTalkFlow = ai.defineFlow(
  {
    name: 'generateToolboxTalkFlow',
    inputSchema: GenerateToolboxTalkInputSchema,
    outputSchema: GenerateToolboxTalkOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
