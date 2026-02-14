'use server';

import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import { firebaseConfig } from '@/firebase/config';

// Explicitly provide the project ID to the googleAI plugin.
// This ensures that Genkit can reliably authenticate in the cloud environment.
const ai = genkit({
  plugins: [googleAI({ projectId: firebaseConfig.projectId })],
});

const gemini = googleAI.model('gemini-1.0-pro');

export {ai, gemini};
