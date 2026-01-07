
'use server';
/**
 * @fileOverview A service matching AI flow that recommends technology providers.
 *
 * - findMatchingServices - A function that takes user requirements and a list of providers to find the best matches.
 */

import { ai } from '@/ai/genkit';
import type { Service } from '@/lib/types';
import { ServiceMatchRequestSchema, ServiceMatchResponseSchema, type ServiceMatchRequest } from './types';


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
) {
  // Ensure providers are mapped to the simplified schema for the prompt.
  const providersForPrompt = request.providers.map((p) => ({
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
