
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
 * It now returns the top 3 recommendations with unique, professionally generated justifications.
 * Incorporates Deployment Address for geographic pinpointing.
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

        // GEOGRAPHIC MATCHING: If the address matches a keyword in description (simulated regional alignment)
        if (key === 'deploymentAddress' && service.description.toLowerCase().includes(lowerVal)) {
            score += 50;
            reasons.push(`verified high-performance availability in the ${val} region`);
        }

        // Higher score for feature/keyword matches
        if (service.features.some(f => f.toLowerCase().includes(lowerVal))) {
            score += 15;
            reasons.push(`includes essential ${val} capabilities`);
        } else if (service.keywords.some(k => k.toLowerCase().includes(lowerVal))) {
            score += 10;
            reasons.push(`aligns with the ${val} requirement`);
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

  // 4. Format the output with unique justifications
  const recommendations: RecommendedService[] = topRecommendations.map((rec, index) => {
      const service = rec.service;
      const idHash = service.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + index;

      const personas = [
          "Architectural Review:",
          "Strategic Alignment:",
          "Operational Outlook:",
          "Consultant's Perspective:",
          "Technical Verdict:"
      ];

      const starters = [
          `We recommend ${service.seller.name} as it`,
          `This solution stands out because it`,
          `${service.seller.name} provides exceptional value by how it`,
          `This is a premier choice since it`,
          `Your requirements are best served here as the platform`
      ];

      const conclusions = [
          `ensuring maximum ROI for your ${serviceCategory.toLowerCase()} project.`,
          `perfectly addressing your organization's specific technical constraints.`,
          `positioning your infrastructure for long-term scalability and security.`,
          `offering a robust and highly vetted feature set for your team.`,
          `matching the high-velocity deployment targets identified in your profile.`
      ];

      const persona = personas[idHash % personas.length];
      const starter = starters[(idHash + 1) % starters.length];
      const conclusion = conclusions[(idHash + 2) % conclusions.length];

      // Build the midsection from specific matches
      let midsection = "";
      if (rec.reasons.length > 0) {
          const uniqueReasons = [...new Set(rec.reasons)];
          if (uniqueReasons.length > 1) {
              const last = uniqueReasons.pop();
              midsection = `${uniqueReasons.join(', ')} and ${last}`;
          } else {
              midsection = uniqueReasons[0];
          }
      } else {
          midsection = service.benefits.split('.')[0].toLowerCase();
      }

      const justification = `${persona} ${starter} ${midsection}, ${conclusion}`;

      return {
          ...service,
          justification: justification,
          matchScore: Math.min(100, Math.round((rec.score / maxScore) * 100))
      }
  });


  return { recommendations };
}
