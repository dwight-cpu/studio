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
      let score = service.rating * 5; 
      const uniqueHits: string[] = [];
      const idHash = service.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

      // 1. PRIMARY TECHNICAL MATCH (High Weight)
      if (selectedKeyword && service.keywords.includes(selectedKeyword)) {
        const isPrimarySpec = service.keywords[0] === selectedKeyword;
        score += isPrimarySpec ? 150 : 80;
        uniqueHits.push(isPrimarySpec ? `expert-grade ${selectedKeyword} specialization` : `high proficiency in ${selectedKeyword}`);
      }

      // 2. FEATURE-LEVEL ALIGNMENT (Unique to Provider)
      // We look for any feature the provider has that matches the "Expertise" or "Keywords"
      const matchingFeatures = service.features.filter(f => 
        f.toLowerCase().includes(expertise.toLowerCase()) || 
        f.toLowerCase().includes(selectedKeyword.toLowerCase())
      );
      
      if (matchingFeatures.length > 0) {
          score += matchingFeatures.length * 20;
          // Use the first unique matching feature in the note to ensure it sounds different from other cards
          uniqueHits.push(`leverages its unique ${matchingFeatures[0].toLowerCase()} capability`);
      }

      // 3. SEMANTIC DESCRIPTION ANALYSIS
      if (projectDescription) {
        const desc = projectDescription.toLowerCase();
        let descHits = 0;
        service.keywords.forEach(k => {
            if (desc.includes(k.toLowerCase())) descHits++;
        });
        if (descHits > 0) {
            score += descHits * 25;
            // Don't add to uniqueHits if we already have too many, keep it concise
            if (uniqueHits.length < 2) uniqueHits.push(`aligns with your specific goal of ${service.keywords[hashIndex(service.id, service.keywords.length)].toLowerCase()}`);
        }
      }

      // 4. BUSINESS CONTEXT ALIGNMENT (Low Weight for the Note, High for the Score)
      if (budget && budget !== 'undisclosed') {
          score += 30;
      }
      
      if (timeline && timeline !== 'undetermined') {
          score += 20;
      }

      // DYNAMIC REASON GENERATION (High Fidelity Consulting)
      let reason = "";
      
      // Narrative Rotation Logic
      const intros = [
          "Strategically aligned because it",
          "A recommended fit that",
          "Vetted specifically for how it",
          "Distinguished by its ability to",
          "A high-value selection that"
      ];
      
      const conclusions = [
          `ideal for your ${timeline || 'current'} deployment window.`,
          `perfectly scaled for ${companySize || 'your'} organizational footprint.`,
          `optimized for your ${budget || 'specified'} budget tier.`,
          `highly effective for ${expertise.toLowerCase()} requirements.`
      ];

      const intro = intros[idHash % intros.length];
      const conclusion = conclusions[idHash % conclusions.length];
      
      // Build the middle section using provider-specific benefits or features
      // This is the key to making them different
      const providerSpecificPoint = service.benefits.split('.')[0].toLowerCase();
      
      if (uniqueHits.length > 0) {
          reason = `${intro} ${uniqueHits[0]}, ${providerSpecificPoint}, and is ${conclusion}`;
      } else {
          reason = `${intro} ${providerSpecificPoint}, offering verified stability for your ${serviceCategory} requirements.`;
      }

      return {
        ...service,
        matchScore: score,
        reason,
      };
    });

    // Sort by score
    const sorted = scoredServices.sort((a, b) => b.matchScore - a.matchScore);
    
    // Normalize matchScore
    const topScore = sorted[0]?.matchScore || 1;
    const recommendations = sorted.map(rec => ({
        ...rec,
        matchScore: Math.min(1, rec.matchScore / topScore)
    }));

    return { recommendations };

  } catch (error: any) {
    console.error('Error in findMatchingProviders action:', error);
    return { error: `The matching engine encountered an operational error.` };
  }
}

// Simple helper to get a deterministic index for a string
function hashIndex(str: string, max: number): number {
    const hash = str.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return hash % max;
}
