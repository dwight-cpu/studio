'use server';

import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

// Let the plugin discover the project ID from the environment, which is more reliable.
const ai = genkit({
  plugins: [googleAI()],
});

const gemini = googleAI.model('gemini-1.0-pro');

export {ai, gemini};
