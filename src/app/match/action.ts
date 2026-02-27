'use server';

import { allGeneratedServices } from '@/lib/providers';
import type { Service } from '@/lib/types';

export type RecommendedService = Service & {
  reason: string;
  matchScore: number;
};

interface MatchFormData {
  projectDescription?: string;
  serviceCategory: string;
  expertise: string;
  keywords: string;
  budget?: string;
  timeline?: string;
  companySize?: string;
}

export async function findMatchingProviders(
  formData: MatchFormData
): Promise<{ recommendations?: RecommendedService[]; error?: string }> {
  try {
    const { 
      projectDescription, 
      serviceCategory, 
      expertise, 
      keywords: selectedKeyword,
      budget,
      timeline,
      companySize
    } = formData;

    // 1. Filter by category first
    const servicesInCategory = allGeneratedServices.filter(
      (service) => service.category === serviceCategory
    );

    if (servicesInCategory.length === 0) {
      return { error: 'No providers found in this category. Please try another category.' };
    }

    // 2. Score each service based on relevance using a more advanced algorithm
    const scoredServices = servicesInCategory.map((service) => {
      // Base score is the service's rating to provide a sensible default ranking
      let score = service.rating;
      const reasons: string[] = [];
      const serviceText = `${service.title.toLowerCase()} ${service.description.toLowerCase()}`;

      // A. Major score for direct keyword match (strongest signal)
      if (selectedKeyword && service.keywords.includes(selectedKeyword)) {
        score += 50;
        reasons.push(`a direct match for the '${selectedKeyword}' requirement`);
      }

      // B. Score from project description analysis (strong signal)
      if (projectDescription) {
        const descriptionWords = new Set(projectDescription.toLowerCase().split(/\s+/).filter(w => w.length > 2));
        let descriptionMatches = 0;
        service.keywords.forEach(serviceKeyword => {
          if (descriptionWords.has(serviceKeyword.toLowerCase())) {
            descriptionMatches++;
          }
        });
        if (descriptionMatches > 0) {
          score += descriptionMatches * 10; // 10 points for each keyword found in description
          reasons.push(`matches ${descriptionMatches} specific skills mentioned in your goals`);
        }
      }

      // C. Business Context alignment (Visual "flair" for the MVP)
      if (budget && budget !== 'undisclosed') {
          score += 5;
          reasons.push(`within your ${budget} budget parameters`);
      }
      
      if (timeline && timeline !== 'undetermined') {
          score += 5;
          reasons.push(`ready for your ${timeline} deployment target`);
      }

      // D. Heuristic score for expertise
      if (expertise) {
          const expertiseWords = expertise.toLowerCase().split(/\s+/).filter(w => w.length > 3);
          let expertiseMatches = 0;
          expertiseWords.forEach(word => {
              if (serviceText.includes(word)) {
                  expertiseMatches++;
              }
          });
          if (expertiseMatches > 0) {
              score += expertiseMatches * 5;
              reasons.push(`expert-level capabilities in ${expertise}`);
          }
      }

      // Construct a meaningful reason for the recommendation
      let reason = `A potential fit based on its ${service.rating.toFixed(1)} rating.`;
      if (reasons.length > 0) {
        const uniqueReasons = Array.from(new Set(reasons));
        if (uniqueReasons.length > 1) {
            const last = uniqueReasons.pop();
            reason = `Strong alignment: ${uniqueReasons.join(', ')}, and ${last}.`;
        } else {
            reason = `Good match: ${uniqueReasons[0]}.`;
        }
      }

      return {
        ...service,
        matchScore: score,
        reason,
      };
    });

    // 3. Sort by score
    const recommendations = scoredServices.sort((a, b) => b.matchScore - a.matchScore);
    
    // Check if the top result has a meaningful score beyond just its rating.
    if (recommendations.length === 0 || recommendations[0].matchScore < 5) {
        return { error: `No providers found that closely match your specific criteria. Try broadening your search or description.` };
    }

    // Normalize matchScore to be a percentage
    const maxScore = recommendations.length > 0 ? recommendations[0].matchScore : 1;
    const finalRecommendations = recommendations.map(rec => ({
        ...rec,
        matchScore: Math.min(1, rec.matchScore / maxScore)
    }));

    return { recommendations: finalRecommendations };

  } catch (error: any) {
    console.error('Error in findMatchingProviders action:', error);
    return { error: `An unexpected error occurred while matching providers.` };
  }
}
