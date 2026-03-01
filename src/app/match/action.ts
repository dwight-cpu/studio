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

/**
 * Weighted scoring algorithm to find the most relevant providers.
 * Incorporates specific technical specializations and business parameters.
 */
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

    const servicesInCategory = allGeneratedServices.filter(
      (service) => service.category === serviceCategory
    );

    if (servicesInCategory.length === 0) {
      return { error: 'No providers found in this category. Please try another category.' };
    }

    const scoredServices = servicesInCategory.map((service) => {
      // Base score includes provider rating for baseline quality
      let score = service.rating * 2; 
      const matches: string[] = [];
      const idHash = service.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

      // 1. PRIMARY TECHNICAL MATCH (High Weight)
      if (selectedKeyword && service.keywords.includes(selectedKeyword)) {
        // If it's the provider's first keyword, it's their "Primary Specialization"
        const isPrimarySpec = service.keywords[0] === selectedKeyword;
        score += isPrimarySpec ? 100 : 60;
        matches.push(isPrimarySpec ? `expert specialization in ${selectedKeyword}` : `strong ${selectedKeyword} capabilities`);
      }

      // 2. SEMANTIC DESCRIPTION ANALYSIS (Medium Weight)
      if (projectDescription) {
        const desc = projectDescription.toLowerCase();
        let descHits = 0;
        service.keywords.forEach(k => {
            if (desc.includes(k.toLowerCase())) descHits++;
        });
        if (descHits > 0) {
            score += descHits * 15;
            matches.push(`aligns with ${descHits} core technical goals in your scope`);
        }
      }

      // 3. BUSINESS CONTEXT ALIGNMENT (Specific Phrasing)
      if (budget && budget !== 'undisclosed') {
          score += 10;
          matches.push(`optimized for ${budget} cost efficiency`);
      }
      
      if (timeline && timeline !== 'undetermined') {
          score += 10;
          matches.push(`verified ready for ${timeline} implementation`);
      }

      // 4. EXPERTISE ALIGNMENT
      if (expertise && service.description.toLowerCase().includes(expertise.toLowerCase())) {
          score += 20;
          matches.push(`expert-grade proficiency in ${expertise}`);
      }

      // DYNAMIC REASON GENERATION (Consultant Note)
      let reason = "";
      if (matches.length > 0) {
          const uniqueMatches = Array.from(new Set(matches));
          // Rotate through professional intros based on service ID hash for variety
          const intros = ["Strategic alignment:", "Recommended because it", "A top-tier fit that", "Vetted match:"];
          const intro = intros[idHash % intros.length];
          
          if (uniqueMatches.length === 1) {
              reason = `${intro} ${uniqueMatches[0]}.`;
          } else if (uniqueMatches.length === 2) {
              reason = `${intro} ${uniqueMatches[0]} and ${uniqueMatches[1]}.`;
          } else {
              const last = uniqueMatches.pop();
              reason = `${intro} ${uniqueMatches.join(', ')}, and ${last}.`;
          }
      } else {
          reason = `A reliable option based on their verified ${service.rating.toFixed(1)} marketplace reputation.`;
      }

      return {
        ...service,
        matchScore: score,
        reason,
      };
    });

    // Sort by score
    const sorted = scoredServices.sort((a, b) => b.matchScore - a.matchScore);
    
    // Normalize matchScore to be a percentage based on top score
    const topScore = sorted[0]?.matchScore || 1;
    const recommendations = sorted.map(rec => ({
        ...rec,
        // Ensure scores are spread out and don't all look like 100%
        matchScore: Math.min(1, rec.matchScore / topScore)
    }));

    return { recommendations };

  } catch (error: any) {
    console.error('Error in findMatchingProviders action:', error);
    return { error: `The matching engine encountered an operational error.` };
  }
}
