
import { z } from 'zod';

// Define the schema for individual providers, consistent with the Service type.
const ProviderSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  keywords: z.array(z.string()),
  rating: z.number(),
});

// Define the input schema for the AI flow.
export const ServiceMatchRequestSchema = z.object({
  projectDescription: z.string().optional().describe("The user's detailed project needs."),
  serviceCategory: z.string().describe('The general category of service the user is looking for.'),
  expertise: z.string().describe('The specific expertise required for the project.'),
  keywords: z.string().describe('A single keyword or technology relevant to the project.'),
  providers: z.array(ProviderSchema).describe('The full list of available service providers to choose from.'),
});
export type ServiceMatchRequest = z.infer<typeof ServiceMatchRequestSchema>;

// Define the output schema for the AI flow.
export const ServiceMatchResponseSchema = z.object({
  recommendations: z
    .array(
      z.object({
        providerId: z.string().describe('The unique ID of the recommended provider.'),
        reason: z.string().describe('A detailed explanation of why this provider is a good match.'),
        matchScore: z.coerce
          .number()
          .min(0)
          .max(1)
          .describe('A confidence score from 0 to 1 indicating how good the match is.'),
      })
    )
    .describe('A list of the top 4 recommended service providers.'),
});
export type ServiceMatchResponse = z.infer<typeof ServiceMatchResponseSchema>;
