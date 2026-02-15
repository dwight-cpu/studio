'use server';
/**
 * @fileOverview A local flow for recommending the best service provider based on user configuration.
 *
 * - generateServiceRecommendation - A function that takes user's needs and finds the best service.
 */

import { allGeneratedServices } from '@/lib/providers';
import { type ServiceRecommendationInput, type ServiceRecommendationOutput, type RecommendedService } from '@/lib/types';
import type { Service } from '@/lib/types';


/**
 * Finds the best service providers by scoring them against the user's configuration.
 * This function runs locally without calling an external AI service.
 * It now returns the top 3 recommendations.
 */
export async function generateServiceRecommendation(input: ServiceRecommendationInput): Promise<ServiceRecommendationOutput> {
  const { serviceCategory, userConfiguration } = input;

  // 1. Filter services by the selected category
  const availableServices = allGeneratedServices.filter(
    (service) => service.category.toLowerCase() === serviceCategory.toLowerCase()
  );

  if (availableServices.length === 0) {
    throw new Error(`No services found for category: ${serviceCategory}`);
  }

  // 2. Score each service based on the user's configuration
  let scoredServices = availableServices.map(service => {
    let score = 0;
    const reasons: string[] = [];

    // Iterate over user's configuration answers
    for (const [key, value] of Object.entries(userConfiguration)) {
      if (!value || (Array.isArray(value) && value.length === 0)) {
        continue;
      }
      
      const checkAndScore = (val: string) => {
        const lowerVal = String(val).toLowerCase();

        // Higher score for feature/keyword matches
        if (service.features.some(f => f.toLowerCase().includes(lowerVal))) {
            score += 15;
            reasons.push(`includes the '${val}' feature`);
        } else if (service.keywords.some(k => k.toLowerCase().includes(lowerVal))) {
            score += 10;
            reasons.push(`matches keyword '${val}'`);
        }

        // Lower score for matches in general description
        if (service.description.toLowerCase().includes(lowerVal)) {
            score += 5;
        }
      }

      if (Array.isArray(value)) {
        value.forEach(v => checkAndScore(String(v)));
      } else {
        checkAndScore(String(value));
      }
    }

    // Add base rating to score to act as a tie-breaker
    score += service.rating;

    return { service, score, reasons };
  });

  // 3. Sort by score to find the best matches
  scoredServices.sort((a, b) => b.score - a.score);

  const topRecommendations = scoredServices.slice(0, 3);
  
  if (topRecommendations.length === 0) {
     throw new Error(`Could not determine a good match for your configuration.`);
  }

  const maxScore = topRecommendations[0].score > 0 ? topRecommendations[0].score : 100;

  // 4. Format the output
  const recommendations: RecommendedService[] = topRecommendations.map(rec => {
      let justification = `This service is a strong recommendation.`;
      if (rec.reasons.length > 0) {
          const uniqueReasons = [...new Set(rec.reasons)];
           if (uniqueReasons.length > 1) {
                const lastReason = uniqueReasons.pop();
                justification = `A strong match because it ${uniqueReasons.join(', ')} and ${lastReason}.`;
            } else {
                justification = `A great choice because it ${uniqueReasons[0]}.`;
            }
      }
      return {
          ...rec.service,
          justification: justification,
          matchScore: Math.min(100, Math.round((rec.score / maxScore) * 100))
      }
  });


  return { recommendations };
}
