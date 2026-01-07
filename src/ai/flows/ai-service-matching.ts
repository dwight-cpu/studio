'use server';
/**
 * @fileOverview A service matching AI flow that recommends technology providers.
 *
 * - findMatchingServices - A function that takes user requirements and a list of providers to find the best matches.
 * - ServiceMatchRequest - The Zod schema for the input to the matching flow.
 * - ServiceMatchResponse - The Zod schema for the output of the matching flow.
 */

import { ai } from '@/ai/genkit';
import { allGeneratedServices } from '@/lib/providers';
import type { Service } from '@/lib/types';
import { z } from 'zod';

// Define the schema for individual providers, consistent with the Service type.
const ProviderSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  keywords: z.array(z.string()),
  rating: z.number(),
});

// Define the input schema for the AI flow.
export const ServiceMatchRequestSchema = z.object({
  projectDescription: z.string().describe('The user\'s detailed project needs.'),
  serviceCategory: z.string().describe('The general category of service the user is looking for.'),
  expertise: z.string().describe('The specific expertise required for the project.'),
  keywords: z.string().describe('Comma-separated keywords or technologies relevant to the project.'),
  providers: z.array(ProviderSchema).describe('The full list of available service providers to choose from.'),
});
export type ServiceMatchRequest = z.infer<typeof ServiceMatchRequestSchema>;

// Define the output schema for the AI flow.
export const ServiceMatchResponseSchema = z.object({
  recommendations: z
    .array(
      z.object({
        providerId: z.string().describe('The unique ID of the recommended provider.'),
        reason: z.string().describe('A detailed explanation of why this provider is a good match.'),
        matchScore: z.coerce
          .number()
          .min(0)
          .max(1)
          .describe('A confidence score from 0 to 1 indicating how good the match is.'),
      })
    )
    .describe('A list of the top 4 recommended service providers.'),
});
export type ServiceMatchResponse = z.infer<typeof ServiceMatchResponseSchema>;

// Define the Genkit prompt for the AI model.
const serviceMatchPrompt = ai.definePrompt({
  name: 'serviceMatchPrompt',
  input: { schema: ServiceMatchRequestSchema },
  output: { schema: ServiceMatchResponseSchema },
  prompt: `
    You are an expert technology consultant. Your task is to analyze a user's project requirements and recommend the most suitable IT service providers from a given list.

    Analyze the user's needs based on the following:
    - Project Description: {{{projectDescription}}}
    - Service Category: {{{serviceCategory}}}
    - Required Expertise: {{{expertise}}}
    - Keywords: {{{keywords}}}

    From the following list of available providers, identify the TOP 4 that are the best fit for the user's needs.

    Available Providers:
    {{#each providers}}
    - Provider ID: {{id}}
      - Title: {{title}}
      - Description: {{description}}
      - Category: {{category}}
      - Keywords: {{#each keywords}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
      - Rating: {{rating}}
    {{/each}}

    For each of your top 4 recommendations, you must provide:
    1.  The 'providerId'.
    2.  A 'reason' explaining in detail why this provider is an excellent match, referencing both the user's needs and the provider's details.
    3.  A 'matchScore' (a number between 0 and 1) representing your confidence in the recommendation.
  `,
});

// Define the Genkit flow that uses the prompt.
const serviceMatchingFlow = ai.defineFlow(
  {
    name: 'serviceMatchingFlow',
    inputSchema: ServiceMatchRequestSchema,
    outputSchema: ServiceMatchResponseSchema,
  },
  async (request) => {
    const llmResponse = await ai.generate({
      model: 'gemini-1.5-flash-latest',
      prompt: serviceMatchPrompt.prompt,
      input: request,
      output: {
        schema: ServiceMatchResponseSchema,
      },
    });

    const output = llmResponse.output();
    if (!output) {
      throw new Error('AI failed to generate a valid response.');
    }
    return output;
  }
);

// Define an exported wrapper function to be called by server actions.
export async function findMatchingServices(
  request: Omit<ServiceMatchRequest, 'providers'> & { providers: Service[] }
): Promise<ServiceMatchResponse> {
  
  // Ensure providers are mapped to the simplified schema for the prompt.
  const providersForPrompt = request.providers.map(p => ({
      id: p.id,
      title: p.title,
      description: p.description,
      category: p.category,
      keywords: p.keywords,
      rating: p.rating,
  }));

  return await serviceMatchingFlow({
    ...request,
    providers: providersForPrompt,
  });
}
