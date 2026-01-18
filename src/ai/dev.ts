import { config } from 'dotenv';
config();

import '@/ai/flows/generate-toolbox-talks.ts';
import '@/ai/flows/summarize-safety-performance.ts';
import '@/ai/flows/generate-safety-suggestions.ts';