import { config } from 'dotenv';
config();

import {instrumentation} from 'genkit';
import {next} from '@genkit-ai/next';

instrumentation.use(next, {
  port: 9002,
});

import '@/ai/flows/ai-service-matching.ts';
import '@/ai/flows/chat-agent.ts';
