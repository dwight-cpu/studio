
import { z } from 'zod';

// Define the schema for a single message in the chat history
export const AssistantMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.array(
    z.object({
      text: z.string().optional(),
      toolRequest: z
        .object({
          name: z.string(),
          input: z.any(),
        })
        .optional(),
      toolResponse: z
        .object({
          name: z.string(),
          output: z.any(),
        })
        .optional(),
    })
  ),
});
export type AssistantMessage = z.infer<typeof AssistantMessageSchema>;

// Define the input schema for the main flow
export const AssistantFlowInputSchema = z.object({
  history: z.array(AssistantMessageSchema),
  prompt: z.string(),
});
export type AssistantFlowInput = z.infer<typeof AssistantFlowInputSchema>;

// Define the output schema for the main flow (the AI's response)
export const AssistantFlowOutputSchema = AssistantMessageSchema;
export type AssistantFlowOutput = z.infer<typeof AssistantFlowOutputSchema>;
