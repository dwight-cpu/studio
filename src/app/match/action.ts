
"use server";

import { matchService } from '@/ai/flows/ai-service-matching';
import { z } from 'zod';

const MatchServiceInputSchema = z.object({
  projectNeeds: z.string(),
  userRatingsWeight: z.number(),
  keywords: z.string(),
  serviceCategory: z.string(),
  expertise: z.string(),
});
export type MatchServiceInput = z.infer<typeof MatchServiceInputSchema>;

const MatchServiceOutputSchema = z.object({
  matchedProviders: z.array(
    z.object({
      providerId: z.string(),
      providerName: z.string(),
      providerUrl: z.string().url(),
      matchScore: z.number(),
      userRating: z.number(),
    })
  ),
});
export type MatchServiceOutput = z.infer<typeof MatchServiceOutputSchema>;


export async function findMatchingServices(input: MatchServiceInput): Promise<{ success: boolean; data?: MatchServiceOutput; error?: string }> {
  try {
    const result = await matchService(input);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error in findMatchingServices:", error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to find matching services.';
    return { success: false, error: errorMessage };
  }
}
