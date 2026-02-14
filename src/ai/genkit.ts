
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

const ai = genkit({
  plugins: [googleAI()],
});

const gemini = googleAI.model('gemini-1.5-flash-latest');

export {ai, gemini};
