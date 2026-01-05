import { config } from 'dotenv';
config();

import {instrumentation} from 'genkit';
import {next} from '@genkit-ai/next';

instrumentation.use(next, {
  port: 9002,
});
