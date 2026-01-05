'use server';

/**
 * @fileOverview An AI-powered service matching tool.
 *
 * - matchService - A function that matches buyers with suitable service providers.
 * - MatchServiceInput - The input type for the matchService function.
 * - MatchServiceOutput - The return type for the matchService function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

const MatchServiceInputSchema = z.object({
  projectNeeds: z.string().describe('Detailed description of the project needs.'),
  userRatingsWeight: z
    .number()
    .min(0)
    .max(1)
    .default(0.5) // Default weight for user ratings
    .describe('Weight given to user ratings in the matching process (0 to 1).'),
  keywords: z.string().describe('Keywords related to the project.'),
  serviceCategory: z.string().describe('Category of the service required.'),
  expertise: z.string().describe('Specific expertise required for the project.'),
});
export type MatchServiceInput = z.infer<typeof MatchServiceInputSchema>;

const MatchServiceOutputSchema = z.object({
  matchedProviders: z.array(
    z.object({
      providerId: z.string().describe('Unique identifier of the service provider.'),
      providerName: z.string().describe('Name of the service provider.'),
      providerUrl: z.string().url().describe("The provider's official website URL."),
      matchScore: z
        .number()
        .min(0)
        .max(1)
        .describe('A score indicating how well the provider matches the project needs (0 to 1).'),
      userRating: z.number().describe('The user rating of the service provider'),
    })
  ).describe('List of service providers matched to the project needs, with match scores.'),
});
export type MatchServiceOutput = z.infer<typeof MatchServiceOutputSchema>;

export async function matchService(input: MatchServiceInput): Promise<MatchServiceOutput> {
  return matchServiceFlow(input);
}

const matchServiceFlow = ai.defineFlow(
  {
    name: 'matchServiceFlow',
    inputSchema: MatchServiceInputSchema,
    outputSchema: MatchServiceOutputSchema,
  },
  async (input) => {
    const prompt = `
      You are an AI-powered service matching tool designed to connect buyers with the most suitable service providers.
      You act as an expert technology advisor, familiar with the Gartner Magic Quadrant.
      Your response must be a valid JSON object that conforms to the provided schema. Do not include any other text or formatting.
      Analyze the following project needs and match the buyer with top-tier service providers.

      Project Needs: ${input.projectNeeds}
      Keywords: ${input.keywords}
      Service Category: ${input.serviceCategory}
      Expertise: ${input.expertise}
      User Ratings Weight: ${input.userRatingsWeight}

      Provide a list of matched service providers with a match score between 0 and 1.
      For each provider, include a unique ID, name, a real and valid official website URL, and their user rating.
    `;

    const llmResponse = await ai.generate({
      model: googleAI.model('gemini-1.5-flash-latest'),
      prompt: prompt,
      output: {
        schema: MatchServiceOutputSchema,
        format: 'json',
      },
    });

    const output = llmResponse.output();
    if (!output) {
      throw new Error('AI failed to generate a valid response.');
    }
    return output;
  }
);
