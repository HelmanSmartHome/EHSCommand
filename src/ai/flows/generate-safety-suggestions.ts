'use server';

/**
 * @fileOverview AI-powered safety suggestion generator for EHS Engineers.
 *
 * - generateSafetySuggestions - A function that generates suggested corrective actions and critical controls.
 * - GenerateSafetySuggestionsInput - The input type for the generateSafetySuggestions function.
 * - GenerateSafetySuggestionsOutput - The return type for the generateSafetySuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSafetySuggestionsInputSchema = z.object({
  hazardDescription: z
    .string()
    .describe('A description of the identified hazard.'),
});
export type GenerateSafetySuggestionsInput = z.infer<
  typeof GenerateSafetySuggestionsInputSchema
>;

const GenerateSafetySuggestionsOutputSchema = z.object({
  correctiveActions: z
    .string()
    .describe('Suggested corrective actions for the hazard.'),
  criticalControls: z
    .string()
    .describe('Suggested critical controls to mitigate the hazard.'),
});
export type GenerateSafetySuggestionsOutput = z.infer<
  typeof GenerateSafetySuggestionsOutputSchema
>;

export async function generateSafetySuggestions(
  input: GenerateSafetySuggestionsInput
): Promise<GenerateSafetySuggestionsOutput> {
  return generateSafetySuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSafetySuggestionsPrompt',
  input: {schema: GenerateSafetySuggestionsInputSchema},
  output: {schema: GenerateSafetySuggestionsOutputSchema},
  prompt: `You are an expert EHS Engineer.  Generate suggested corrective actions and critical controls for the identified hazard.

Hazard Description: {{{hazardDescription}}}

Corrective Actions:

Critical Controls: `,
});

const generateSafetySuggestionsFlow = ai.defineFlow(
  {
    name: 'generateSafetySuggestionsFlow',
    inputSchema: GenerateSafetySuggestionsInputSchema,
    outputSchema: GenerateSafetySuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
