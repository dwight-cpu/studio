import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

const ai = genkit({
  plugins: [googleAI()],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});

const gemini = ai.model('googleai/gemini-1.5-flash-latest');

export {ai, gemini};
