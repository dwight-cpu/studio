'use server';

import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

// In a managed Google Cloud environment, the Genkit plugin can automatically
// detect the project ID. Removing the explicit ID to avoid potential auth conflicts.
const ai = genkit({
  plugins: [googleAI()],
});

const gemini = googleAI.model('gemini-1.0-pro');

export {ai, gemini};
