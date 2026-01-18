'use server';

import {
  generateToolboxTalk,
  type GenerateToolboxTalkInput,
  type GenerateToolboxTalkOutput,
} from '@/ai/flows/generate-toolbox-talks';
import {
  summarizeSafetyPerformance,
  type SummarizeSafetyPerformanceInput,
  type SummarizeSafetyPerformanceOutput,
} from '@/ai/flows/summarize-safety-performance';
import {
  generateSafetySuggestions,
  type GenerateSafetySuggestionsInput,
  type GenerateSafetySuggestionsOutput,
} from '@/ai/flows/generate-safety-suggestions';

export async function generateToolboxTalkAction(
  input: GenerateToolboxTalkInput
): Promise<GenerateToolboxTalkOutput | { error: string }> {
  try {
    const result = await generateToolboxTalk(input);
    return result;
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate toolbox talk.' };
  }
}

export async function summarizeSafetyPerformanceAction(
  input: SummarizeSafetyPerformanceInput
): Promise<SummarizeSafetyPerformanceOutput | { error: string }> {
  try {
    const result = await summarizeSafetyPerformance(input);
    return result;
  } catch (error) {
    console.error(error);
    return { error: 'Failed to summarize performance.' };
  }
}

export async function generateSafetySuggestionsAction(
  input: GenerateSafetySuggestionsInput
): Promise<GenerateSafetySuggestionsOutput | { error: string }> {
  try {
    const result = await generateSafetySuggestions(input);
    return result;
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate safety suggestions.' };
  }
}
