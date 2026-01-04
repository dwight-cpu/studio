import {genkit, ai} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

genkit({
  plugins: [googleAI()],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});

const gemini = ai.model('googleai/gemini-1.5-flash-latest');

export {ai, gemini};
