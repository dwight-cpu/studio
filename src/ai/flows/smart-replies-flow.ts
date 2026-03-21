'use server';
/**
 * @fileOverview A specialized flow for generating context-aware smart replies in the enterprise messenger.
 *
 * - generateSmartReplies - A function that suggests three professional responses based on chat context and user role.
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

User Role Context: {{#if role}}{{{role}}}{{else}}Buyer{{/if}}
Context Domain: {{#if category}}{{{category}}}{{else}}General Technology{{/if}}

Last Message: "{{{lastMessage}}}"

If the role is 'Admin', suggestions should focus on technical validation, ROI analysis, or moving to the next architectural milestone.
If the role is 'Buyer', suggestions should facilitate the next step in the sales or discovery process.

Suggestions must be brief, high-confidence, and authoritative.`,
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
