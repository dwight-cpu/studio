
'use server';
/**
 * @fileOverview An AI flow for recommending the best service provider based on user configuration.
 *
 * - generateServiceRecommendation - A function that takes user's needs and finds the best service.
 * - ServiceRecommendationInput - The input type for the flow.
 * - ServiceRecommendationOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { allGeneratedServices } from '@/lib/providers';
import type { Service } from '@/lib/types';

export const ServiceRecommendationInputSchema = z.object({
  serviceCategory: z.string().describe('The category of service the user is looking for.'),
  userConfiguration: z.object({}).passthrough().describe('A JSON object representing the user\'s answers from the configuration wizard.'),
});
export type ServiceRecommendationInput = z.infer<typeof ServiceRecommendationInputSchema>;

export const ServiceRecommendationOutputSchema = z.object({
  recommendedServiceId: z.string().describe('The unique ID of the single best service provider that matches the user\'s needs.'),
  justification: z.string().describe('A concise, user-friendly explanation of why this specific service was recommended, highlighting how it meets the user\'s criteria.'),
  confidenceScore: z.number().min(0).max(1).describe('A score from 0 to 1 indicating the confidence in this recommendation.'),
});
export type ServiceRecommendationOutput = z.infer<typeof ServiceRecommendationOutputSchema>;

// This is the main function that will be called from the frontend.
export async function generateServiceRecommendation(input: ServiceRecommendationInput): Promise<ServiceRecommendationOutput> {
  // Filter available services by the selected category
  const availableServices = allGeneratedServices.filter(
    (service) => service.category.toLowerCase() === input.serviceCategory.toLowerCase()
  );

  if (availableServices.length === 0) {
    throw new Error(`No services found in the category: ${input.serviceCategory}`);
  }

  // Sanitize services for the prompt - only include relevant fields
  const servicesForPrompt = availableServices.map(s => ({
      id: s.id,
      title: s.title,
      description: s.description,
      price: s.price,
      rating: s.rating,
      keywords: s.keywords,
      features: s.features,
  }));

  // Call the Genkit flow with the user's config and the filtered list of services
  return serviceRecommendationFlow({ ...input, availableServices: servicesForPrompt });
}


const serviceRecommendationFlow = ai.defineFlow(
  {
    name: 'serviceRecommendationFlow',
    inputSchema: ServiceRecommendationInputSchema.extend({
        availableServices: z.array(z.object({
            id: z.string(),
            title: z.string(),
            description: z.string(),
            price: z.number(),
            rating: z.number(),
            keywords: z.array(z.string()),
            features: z.array(z.string()),
        }))
    }),
    outputSchema: ServiceRecommendationOutputSchema,
  },
  async ({ serviceCategory, userConfiguration, availableServices }) => {
    const prompt = `
      You are an expert Solutions Architect for a major IT marketplace. Your task is to recommend the single best service provider to a customer based on their needs.

      Analyze the user's requirements and compare them against the list of available services to find the best possible match.

      **User Requirements for Service Category "${serviceCategory}":**
      \`\`\`json
      ${JSON.stringify(userConfiguration, null, 2)}
      \`\`\`

      **Available Services in this Category:**
      \`\`\`json
      ${JSON.stringify(availableServices, null, 2)}
      \`\`\`

      **Your Task:**
      1.  **Analyze:** Carefully review the user's configuration and each available service's description, features, and keywords.
      2.  **Select:** Choose the single best service that most closely matches the user's requirements. Prioritize direct feature matches and alignment with the user's stated needs (e.g., user count, performance needs). Use the service rating as a secondary factor.
      3.  **Justify:** Write a short, clear justification (2-3 sentences) explaining *why* you chose this service. Mention specific criteria from the user's configuration that the service meets. For example, "This provider is a great fit because it supports the high-throughput you need and includes advanced security features like Intrusion Prevention."
      4.  **Output:** Return the result in the required structured format.
    `;

    const { output } = await ai.generate({
      prompt,
      model: 'googleai/gemini-pro',
      output: {
          schema: ServiceRecommendationOutputSchema,
      },
      config: {
          temperature: 0.1, // Lower temperature for more deterministic, fact-based recommendations
      }
    });

    if (!output) {
      throw new Error("The AI failed to generate a recommendation.");
    }
    
    return output;
  }
);
