'use server';

import { findMatchingServices } from '@/ai/flows/ai-service-matching';
import { allGeneratedServices } from '@/lib/providers';
import type { Service } from '@/lib/types';

interface FormInput {
  projectDescription: string;
  serviceCategory: string;
  expertise: string;
  keywords: string;
}

export type RecommendedService = Service & {
  reason: string;
  matchScore: number;
};

export async function findMatchingProviders(
  formData: FormInput
): Promise<{ recommendations?: RecommendedService[]; error?: string }> {
  try {
    // Call the AI flow with the form data and the complete list of services.
    const aiResponse = await findMatchingServices({
      ...formData,
      providers: allGeneratedServices,
    });

    if (!aiResponse || !aiResponse.recommendations || aiResponse.recommendations.length === 0) {
      return { error: 'The AI could not find any matching providers. Please try refining your search.' };
    }

    // Create a map for quick lookup of services by their ID.
    const servicesMap = new Map(allGeneratedServices.map((service) => [service.id, service]));

    // Enrich the AI recommendations with the full service details.
    const enrichedRecommendations: RecommendedService[] = aiResponse.recommendations
      .map((rec) => {
        const service = servicesMap.get(rec.providerId);
        if (!service) {
          return null; // Provider ID from AI was not found in our list.
        }
        return {
          ...service,
          reason: rec.reason,
          matchScore: rec.matchScore,
        };
      })
      .filter((rec): rec is RecommendedService => rec !== null); // Filter out any nulls.

    if (enrichedRecommendations.length === 0) {
        return { error: 'Could not retrieve details for the recommended providers.' };
    }
    
    // Sort recommendations by matchScore in descending order.
    enrichedRecommendations.sort((a, b) => b.matchScore - a.matchScore);

    return { recommendations: enrichedRecommendations };
  } catch (error) {
    console.error('Error in findMatchingProviders action:', error);
    // Return a generic error message to the client.
    return { error: 'An unexpected error occurred while matching providers. Please try again later.' };
  }
}
