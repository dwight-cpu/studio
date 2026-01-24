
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

    // 2. Score each service based on relevance
    const scoredServices = servicesInCategory.map((service) => {
      let score = 0;
      let reasons: string[] = [];

      // Major score for direct keyword match
      if (service.keywords.includes(selectedKeyword)) {
        score += 10;
        reasons.push(`directly matches the '${selectedKeyword}' requirement`);
      }

      // Score from project description analysis.
      // Give points for each of the service's keywords found in the description.
      if (projectDescription) {
        const descriptionWords = new Set(projectDescription.toLowerCase().split(/\s+/).filter(w => w.length > 2));
        let keywordMatches = 0;
        
        service.keywords.forEach(serviceKeyword => {
          if (descriptionWords.has(serviceKeyword.toLowerCase())) {
            keywordMatches++;
          }
        });

        if (keywordMatches > 0) {
          score += keywordMatches * 2; // More weight for description matches
          reasons.push(`project description mentions ${keywordMatches} relevant skill(s)`);
        }
      }
      
      // Add rating as a minor tie-breaker. Normalized to be between ~0.8 and 1.0
      if (score > 0) { // Only add rating score if there's some other match
        score += service.rating / 5;
      }
      
      // Create a descriptive reason based on the matches
      let reason = "Recommended based on service category.";
      if (reasons.length > 0) {
        if (reasons.length > 1) {
            const last = reasons.pop();
            reason = `A strong match because it ${reasons.join(', ')} and the ${last}.`;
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

    // 3. Sort by score and filter out services with a score of 0
    const recommendations = scoredServices
      .filter(s => s.matchScore > 0)
      .sort((a, b) => b.matchScore - a.matchScore);
    
    if (recommendations.length === 0) {
        // Provide a more helpful error if no matches are found
        return { error: `No providers found that match your specific criteria for '${selectedKeyword}'. Try broadening your search by selecting a different keyword or adding more details to the project description.` };
    }

    // Normalize matchScore to be a percentage of the highest score for the progress bar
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
