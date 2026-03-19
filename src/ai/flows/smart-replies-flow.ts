'use server';
/**
 * @fileOverview A specialized flow for generating context-aware smart replies in the enterprise messenger.
 *
 * - generateSmartReplies - A function that suggests three professional responses based on chat context.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { SmartReplyInputSchema, type SmartReplyInput, type SmartReplyOutput } from '@/lib/types';

const SmartReplyOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('Exactly three professional short reply suggestions.'),
});

export async function generateSmartReplies(input: SmartReplyInput): Promise<SmartReplyOutput> {
  return smartRepliesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartRepliesPrompt',
  input: { schema: SmartReplyInputSchema },
  output: { schema: SmartReplyOutputSchema },
  prompt: `You are an enterprise IT procurement assistant. 
Based on the following last message in a chat, suggest exactly three short, professional, and actionable replies.
Context Domain: {{#if category}}{{{category}}}{{else}}General Technology{{/if}}

Last Message: "{{{lastMessage}}}"

Suggestions should facilitate the next step in the sales or technical discovery process.`,
});

const smartRepliesFlow = ai.defineFlow(
  {
    name: 'smartRepliesFlow',
    inputSchema: SmartReplyInputSchema,
    outputSchema: SmartReplyOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
