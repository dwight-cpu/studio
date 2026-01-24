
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
    const { projectDescription, serviceCategory, expertise, keywords: selectedKeyword } = formData;

    // 1. Filter by category first
    const servicesInCategory = allGeneratedServices.filter(
      (service) => service.category === serviceCategory
    );

    if (servicesInCategory.length === 0) {
      return { error: 'No providers found in this category. Please try another category.' };
    }

    // 2. Score each service
    const scoredServices = servicesInCategory.map((service) => {
      let score = 0;
      let reasons: string[] = [];

      // Score for selected keyword match
      if (service.keywords.includes(selectedKeyword)) {
        score += 3;
        reasons.push(`matches the required keyword '${selectedKeyword}'`);
      }

      // Score for expertise match
      const categoryExpertise = categoryDetails[service.category]?.expertise || [];
      if (categoryExpertise.includes(expertise)) {
          score += 2;
          reasons.push(`aligns with the selected expertise '${expertise}'`);
      }

      // Score from project description
      if (projectDescription) {
        const descriptionWords = new Set(projectDescription.toLowerCase().split(/\s+/).filter(w => w.length > 2));
        let keywordMatches = 0;
        service.keywords.forEach(serviceKeyword => {
          if (descriptionWords.has(serviceKeyword.toLowerCase())) {
            keywordMatches++;
          }
        });
        if (keywordMatches > 0) {
            score += keywordMatches;
            reasons.push(`project description mentions relevant keywords`);
        }
      }
      
      // Add rating as a small tie-breaker
      score += service.rating / 10;

      // Create a descriptive reason
      let reason = "This provider is a potential match based on the service category.";
      if (reasons.length > 0) {
        if (reasons.length > 1) {
            const last = reasons.pop();
            reason = `A strong match because it ${reasons.join(', ')} and ${last}.`;
        } else {
            reason = `A good match because it ${reasons[0]}.`;
        }
      }

      return {
        ...service,
        matchScore: score,
        reason,
      };
    });

    // 3. Sort by score and return all matches
    const recommendations = scoredServices
      .filter(s => s.matchScore > 0) // Only show services that had at least some match
      .sort((a, b) => b.matchScore - a.matchScore);
    
    if (recommendations.length === 0) {
        return { error: 'No providers found closely matching your criteria. Try broadening your search or providing more details in the description.' };
    }

    // Normalize matchScore to be a percentage of the highest score
    const maxScore = recommendations.length > 0 ? recommendations[0].matchScore : 1;
    const finalRecommendations = recommendations.map(rec => ({
        ...rec,
        matchScore: Math.min(1, rec.matchScore / maxScore)
    }));


    return { recommendations: finalRecommendations };

  } catch (error: any) {
    console.error('Error in findMatchingProviders action:', error);
    return { error: `An unexpected error occurred while matching providers: ${error.message}` };
  }
}
