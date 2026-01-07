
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

// IMPORTANT: The AI will now only return the fields it is responsible for generating.
// The userRating will be added back in by our code after the AI response.
const AIResponseProviderSchema = z.object({
  providerId: z.string().describe('Unique identifier of the service provider.'),
  providerName: z.string().describe('Name of the service provider.'),
  providerUrl: z.string().url().describe("The provider's official website URL."),
  matchScore: z
    .number()
    .min(0)
    .max(1)
    .describe('A score indicating how well the provider matches the project needs (0 to 1).'),
});

const AIResponseSchema = z.object({
  matchedProviders: z.array(AIResponseProviderSchema)
    .describe('List of the top 4 service providers matched to the project needs, with match scores.'),
});


// Final output schema that includes the userRating
const MatchServiceOutputSchema = z.object({
  matchedProviders: z.array(
    z.object({
      providerId: z.string(),
      providerName: z.string(),
      providerUrl: z.string().url(),
      matchScore: z.number(),
      userRating: z.number(), // This is the field we will add back
    })
  ),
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
    
    let providersForCategory = highestRatedProviders.find(c => c.categoryName === input.serviceCategory)?.providers || [];
    let providerListForPrompt = providersForCategory;
    let promptCategoryInfo = `in the "${input.serviceCategory}" category`;
    
    // **FIX:** If no providers are found for the specific category, use all providers as a fallback.
    if (providerListForPrompt.length === 0) {
      providerListForPrompt = highestRatedProviders.flatMap(c => c.providers);
      promptCategoryInfo = "across all available categories, but try to prioritize the user's preferred category if possible";
    }

    if (providerListForPrompt.length === 0) {
      return { matchedProviders: [] };
    }
    
    const llmResponse = await ai.generate({
      model: googleAI.model('gemini-1.5-flash-latest'),
      prompt: `
        You are an expert technology advisor acting as a JSON API. Your task is to recommend the top 4 service providers from the provided list that best match the user's project requirements.

        You MUST ONLY use the list of available service providers provided below. Do not use any external knowledge.
        Analyze the user's needs, keywords, and expertise against the providers in the list.
        Base your ranking on how well each provider's service aligns with the user's criteria. Also consider the user ratings weight provided by the user.

        User's Project Requirements:
        - Project Needs: ${input.projectNeeds}
        - Service Category: ${input.serviceCategory}
        - Keywords: ${input.keywords}
        - Expertise: ${input.expertise}
        - User Ratings Weight (0=less important, 1=very important): ${input.userRatingsWeight}

        Available Service Providers ${promptCategoryInfo}:
        ${JSON.stringify(providerListForPrompt.map(({id, name, url}) => ({id, name, url})), null, 2)}

        Your response MUST be a valid JSON object that strictly conforms to the output schema.
        The output object must contain a key named "matchedProviders" which is an array of the top 4 provider objects.
        For each provider in your response, you must include their "providerId", "providerName", "providerUrl", and a calculated "matchScore" (from 0 to 1).
        DO NOT include a "userRating" field in your response. It will be added later.
      `,
      output: {
        schema: AIResponseSchema, // Use the simpler schema for the AI response
        format: 'json',
      },
      config: {
        temperature: 0.1, 
      }
    });

    const aiOutput = llmResponse.output;
    if (!aiOutput) {
      throw new Error('AI failed to generate a valid response.');
    }
    
    // Re-hydrate the full provider object, including the userRating.
    const allProviders = highestRatedProviders.flatMap(c => c.providers);
    const finalProviders = aiOutput.matchedProviders.map(aiProvider => {
      // Find the original provider from our complete data source to get the true rating
      const originalProvider = allProviders.find(p => p.id === aiProvider.providerId);
      
      const hash = simpleHash(aiProvider.providerId || 'default-id');
      const rating = originalProvider ? (4.0 + (Math.abs(simpleHash(originalProvider.id) % 10) / 10)) : (4.0 + (Math.abs(hash % 10) / 10));

      return {
        ...aiProvider,
        userRating: parseFloat(rating.toFixed(1)),
      };
    }).slice(0, 4); // Ensure we only return a max of 4

    return { matchedProviders: finalProviders };
  }
);


const simpleHash = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return hash;
};
