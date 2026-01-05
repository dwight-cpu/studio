
'use server';

/**
 * @fileOverview An AI-powered service matching tool that recommends providers from a predefined list.
 *
 * - matchService - A function that matches buyers with suitable service providers.
 * - MatchServiceInput - The input type for the matchService function.
 * - MatchServiceOutput - The return type for the matchService function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';
import { highestRatedProviders } from '@/lib/providers';

const MatchServiceInputSchema = z.object({
  projectNeeds: z.string().describe('Detailed description of the project needs.'),
  userRatingsWeight: z
    .number()
    .min(0)
    .max(1)
    .default(0.5)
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
  ).describe('List of the top 4 service providers matched to the project needs, with match scores.'),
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
    
    const providersForCategory = highestRatedProviders.find(c => c.categoryName === input.serviceCategory)?.providers || [];

    if (providersForCategory.length === 0) {
      return { matchedProviders: [] };
    }
    
    const llmResponse = await ai.generate({
      model: googleAI.model('gemini-1.5-flash-latest'),
      prompt: `
        You are an AI-powered service matching tool acting as an expert technology advisor. Your goal is to recommend the top 4 service providers from the provided list that best match the user's project requirements.

        Analyze the user's needs and the provided list of providers. Return a ranked list of the top 4 matches.
        Base your ranking on how well each provider's service aligns with the user's project needs, keywords, and required expertise. Also consider the user ratings weight provided by the user.

        User's Project Requirements:
        - Project Needs: ${input.projectNeeds}
        - Service Category: ${input.serviceCategory}
        - Keywords: ${input.keywords}
        - Expertise: ${input.expertise}
        - User Ratings Weight (0=less important, 1=very important): ${input.userRatingsWeight}

        Available Service Providers in the "${input.serviceCategory}" category:
        ${JSON.stringify(providersForCategory, null, 2)}

        Your response MUST be a valid JSON object that conforms to the output schema.
        The output should contain a key "matchedProviders" which is an array of the top 4 provider objects.
        For each provider, include their ID, name, URL, a calculated match score (0 to 1), and their existing user rating from the input data. Do not invent a user rating.
      `,
      output: {
        schema: MatchServiceOutputSchema,
        format: 'json',
      },
    });

    const output = llmResponse.output;
    if (!output) {
      throw new Error('AI failed to generate a valid response.');
    }
    
    // Ensure we only return up to 4 providers, as requested.
    output.matchedProviders = output.matchedProviders.slice(0, 4);

    return output;
  }
);
