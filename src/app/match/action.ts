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

    const scoredServices = servicesInCategory.map((service, index) => {
      // Base score includes provider rating for baseline quality
      let score = service.rating * 5; 
      const uniqueHits: string[] = [];
      const idHash = service.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + index;

      // 1. PRIMARY TECHNICAL MATCH (High Weight)
      if (selectedKeyword && service.keywords.includes(selectedKeyword)) {
        const isPrimarySpec = service.keywords[0] === selectedKeyword;
        score += isPrimarySpec ? 150 : 80;
        uniqueHits.push(isPrimarySpec ? `expert-grade ${selectedKeyword} specialization` : `high proficiency in ${selectedKeyword}`);
      }

      // 2. FEATURE-LEVEL ALIGNMENT (Unique to Provider)
      const matchingFeatures = service.features.filter(f => 
        f.toLowerCase().includes(expertise.toLowerCase()) || 
        f.toLowerCase().includes(selectedKeyword.toLowerCase())
      );
      
      if (matchingFeatures.length > 0) {
          score += matchingFeatures.length * 20;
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
            if (uniqueHits.length < 2) uniqueHits.push(`specifically aligns with your target goal of ${service.keywords[hashIndex(service.id, service.keywords.length)].toLowerCase()}`);
        }
      }

      // 4. BUSINESS CONTEXT ALIGNMENT
      if (budget && budget !== 'undisclosed') score += 30;
      if (timeline && timeline !== 'undetermined') score += 20;

      // 5. DYNAMIC CONSULTANT NOTE GENERATION
      const personas = [
          "Strategic Insight:",
          "Consultant Recommendation:",
          "Technical Alignment:",
          "Performance Outlook:",
          "Ecosystem Fit:",
          "Architectural Review:",
          "Risk Assessment:"
      ];
      
      const connectors = [
          "is uniquely positioned because it",
          "stands out for how it",
          "is highly recommended as it",
          "excels specifically by how it",
          "provides superior value since it",
          "is the logical choice given its",
          "demonstrates industry leadership through"
      ];
      
      const conclusions = [
          `ideal for your ${timeline || 'current'} deployment window.`,
          `perfectly scaled for ${companySize || 'your'} organizational footprint.`,
          `optimized for your ${budget || 'specified'} budget tier.`,
          `highly effective for ${expertise.toLowerCase()} requirements.`,
          `verified for global ${serviceCategory.toLowerCase()} standards.`,
          `addressing the core challenges of your digital strategy.`,
          `enabling high-velocity technical transformation.`
      ];

      const persona = personas[idHash % personas.length];
      const connector = connectors[(idHash + 1) % connectors.length];
      const conclusion = conclusions[(idHash + 2) % conclusions.length];
      
      // Build the core narrative from provider-specific data
      const providerPoint = service.benefits.split('.')[0].toLowerCase();
      
      let reason = `${persona} ${service.seller.name} ${connector} ${uniqueHits.length > 0 ? uniqueHits[0] : providerPoint}, and is ${conclusion}`;

      return {
        ...service,
        matchScore: score,
        reason,
      };
    });

    const sorted = scoredServices.sort((a, b) => b.matchScore - a.matchScore);
    
    // Normalize matchScore to 0-1 range for the progress bar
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

function hashIndex(str: string, max: number): number {
    const hash = str.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return hash % max;
}
