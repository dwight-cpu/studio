
'use server';

import { allGeneratedServices } from '@/lib/providers';
import type { Service } from '@/lib/types';
import { categoryDetails } from '@/lib/category-data';

export type RecommendedService = Service & {
  reason: string;
  matchScore: number;
};

interface MatchFormData {
  projectDescription?: string;
  serviceCategory: string;
  expertise: string;
  keywords: string;
}

export async function findMatchingProviders(
  formData: MatchFormData
): Promise<{ recommendations?: RecommendedService[]; error?: string }> {
  try {
    const { serviceCategory, expertise, keywords } = formData;

    const filteredServices = allGeneratedServices.filter((service) => {
      // Rule 1: Must match the selected category
      const categoryMatch = service.category === serviceCategory;
      if (!categoryMatch) return false;
      
      // Rule 2: Must include the selected keyword in its keyword list
      const keywordMatch = service.keywords.includes(keywords);
      if (!keywordMatch) return false;

      // Rule 3: The selected expertise must be valid for the service's category
      const categoryExpertise = categoryDetails[service.category]?.expertise || [];
      const expertiseMatch = categoryExpertise.includes(expertise);
      if (!expertiseMatch) return false;

      return true;
    });

    if (filteredServices.length === 0) {
      return { error: 'No providers found matching your specific criteria. Try broadening your search.' };
    }

    // Transform the filtered services into the format the UI expects
    const recommendations: RecommendedService[] = filteredServices.map((service) => ({
      ...service,
      reason: `A strong match based on the selected category, expertise, and keyword requirements.`,
      matchScore: 1.0, // Score is 100% for a direct match
    }));

    // Sort by rating as a secondary factor and take the top 4
    const sortedRecommendations = recommendations
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4);

    return { recommendations: sortedRecommendations };
    
  } catch (error: any) {
    console.error('Error in findMatchingProviders action:', error);
    return { error: `An unexpected error occurred while filtering providers: ${error.message}` };
  }
}
