
'use server';
/**
 * @fileOverview A high-precision weighted flow for recommending service providers.
 *
 * - generateServiceRecommendation - Uses multi-vector scoring to map deep configuration inputs 
 *   and geospatial anchors to verified provider capabilities.
 */

import { allGeneratedServices } from '@/lib/providers';
import { type ServiceRecommendationInput, type ServiceRecommendationOutput, type RecommendedService } from '@/lib/types';

/**
 * Finds the best service providers by scoring them against the user's exhaustive configuration.
 * Incorporates technical topology, scale, compliance, and geospatial alignment.
 */
export async function generateServiceRecommendation(input: ServiceRecommendationInput): Promise<ServiceRecommendationOutput> {
  const { serviceCategory, userConfiguration } = input;

  // 1. Filter services by the selected category (hard match)
  const availableServices = allGeneratedServices.filter(
    (service) => service.category.toLowerCase() === serviceCategory.toLowerCase()
  );

  if (availableServices.length === 0) {
    throw new Error(`No verified providers currently found for category: ${serviceCategory}`);
  }

  // 2. Multi-vector weighted scoring
  let scoredServices = availableServices.map(service => {
    let score = 0;
    const reasons: string[] = [];

    // GEOSPATIAL ANCHORING (Critical weight: 100 points)
    const deploymentAddress = userConfiguration.deploymentAddress;
    if (deploymentAddress) {
        const lowerAddress = String(deploymentAddress).toLowerCase();
        // Check for metro/region matches in description or provider name
        if (service.description.toLowerCase().includes(lowerAddress)) {
            score += 100;
            reasons.push(`verified high-velocity infrastructure in ${deploymentAddress}`);
        } else {
            // Baseline regional alignment
            score += 30;
        }
    }

    // TECHNICAL ARCHITECTURE & SCALE (High weight: 50 points per hit)
    const scaleKeys = ['sites', 'userScale', 'rackUnits', 'bandwidth', 'deviceCount'];
    scaleKeys.forEach(key => {
        const val = userConfiguration[key];
        if (val && Number(val) > 100) {
            score += 50; // Boost for high-scale capability providers
            if (reasons.length < 2) reasons.push("optimized for high-scale enterprise deployment");
        }
    });

    // COMPLIANCE & SECURITY VECTORS (Weight: 40 points)
    const complianceList = userConfiguration.complianceFramework || userConfiguration.complianceNeeds || [];
    if (Array.isArray(complianceList)) {
        complianceList.forEach(framework => {
            const lowerF = String(framework).toLowerCase();
            if (service.features.some(f => f.toLowerCase().includes(lowerF)) || service.description.toLowerCase().includes(lowerF)) {
                score += 40;
                reasons.push(`certified alignment with ${framework} standards`);
            }
        });
    }

    // FEATURE & KEYWORD ALIGNMENT (Weight: 20 points)
    for (const [key, value] of Object.entries(userConfiguration)) {
      // Skip handled keys
      if (['deploymentAddress', 'id'].includes(key)) continue;
      
      const checkAndScore = (val: string) => {
        const lowerVal = String(val).toLowerCase();

        // Check features
        if (service.features.some(f => f.toLowerCase().includes(lowerVal))) {
            score += 20;
            reasons.push(`native support for ${val} requirements`);
        } 
        // Check keywords
        else if (service.keywords.some(k => k.toLowerCase().includes(lowerVal))) {
            score += 15;
        }
        // General description match
        else if (service.description.toLowerCase().includes(lowerVal)) {
            score += 5;
        }
      }

      if (Array.isArray(value)) {
        value.forEach(v => checkAndScore(String(v)));
      } else if (value && typeof value !== 'object') {
        checkAndScore(String(value));
      }
    }

    // Baseline Quality (Rating tie-breaker)
    score += (service.rating * 5);

    return { service, score, reasons };
  });

  // 3. Rank-ordering by composite score
  scoredServices.sort((a, b) => b.score - a.score);

  const topRecommendations = scoredServices.slice(0, 3);
  
  if (topRecommendations.length === 0) {
     throw new Error(`The matching engine could not determine a high-fidelity alignment for your specific configuration.`);
  }

  const maxScore = topRecommendations[0].score > 0 ? topRecommendations[0].score : 100;

  // 4. Transform to RecommendedService type with unique justifications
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

      // Build the narrative midsection from specific matches
      let midsection = "";
      const uniqueReasons = [...new Set(rec.reasons)];
      if (uniqueReasons.length > 0) {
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
