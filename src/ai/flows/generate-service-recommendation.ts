'use server';
/**
 * @fileOverview A local flow for recommending the best service provider based on user configuration.
 *
 * - generateServiceRecommendation - A function that takes user's needs and finds the best service.
 */

import { allGeneratedServices } from '@/lib/providers';
import { type ServiceRecommendationInput, type ServiceRecommendationOutput } from '@/lib/types';
import type { Service } from '@/lib/types';


/**
 * Finds the best service provider by scoring them against the user's configuration.
 * This function runs locally without calling an external AI service.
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
  const scoredServices = availableServices.map(service => {
    let score = 0;
    const reasons: string[] = [];

    // Iterate over user's configuration answers
    for (const [key, value] of Object.entries(userConfiguration)) {
      if (!value || (Array.isArray(value) && value.length === 0)) {
        continue;
      }
      
      const checkAndScore = (val: string) => {
        const lowerVal = val.toLowerCase();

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

  // 3. Sort by score to find the best match
  scoredServices.sort((a, b) => b.score - a.score);

  const topRecommendation = scoredServices[0];

  if (!topRecommendation || topRecommendation.score <= 5) { // Threshold to ensure a meaningful match
    // If no good match, recommend the highest-rated service in the category as a fallback
    const highestRated = availableServices.sort((a,b) => b.rating - a.rating)[0];
    return {
        recommendedServiceId: highestRated.id,
        justification: `While no single provider was a perfect match for all your criteria, this is the highest-rated service in the "${serviceCategory}" category. It is a strong, general-purpose solution worth considering.`
    };
  }
  
  // 4. Create justification text
  let justification = `This service is our top recommendation.`;
  if (topRecommendation.reasons.length > 0) {
      const uniqueReasons = [...new Set(topRecommendation.reasons)];
       if (uniqueReasons.length > 1) {
            const lastReason = uniqueReasons.pop();
            justification = `A strong match because it ${uniqueReasons.join(', ')} and ${lastReason}.`;
        } else {
            justification = `A great choice because it ${uniqueReasons[0]}.`;
        }
  }

  return {
    recommendedServiceId: topRecommendation.service.id,
    justification: justification,
  };
}
