import { config } from 'dotenv';
config();

import {instrumentation} from 'genkit';
import {next} from '@genkit-ai/next';

instrumentation.use(next, {
  port: 3000,
  nextJsDir: '.',
});

import '@/ai/flows/ai-service-matching.ts';
import '@/ai/flows/chat-agent.ts';
