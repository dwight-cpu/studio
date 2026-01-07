
'use server';
/**
 * @fileOverview A conversational AI agent for the Volicron IT Marketplace.
 *
 * - assistantFlow - The main flow that powers the chatbot.
 * - AssistantMessage - The schema for a message in the conversation.
 */

import { ai, gemini } from '@/ai/genkit';
import { allGeneratedServices } from '@/lib/providers';
import { z } from 'zod';
import { googleAI } from '@genkit-ai/google-genai';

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
const AssistantFlowInputSchema = z.object({
  history: z.array(AssistantMessageSchema),
  prompt: z.string(),
});
export type AssistantFlowInput = z.infer<typeof AssistantFlowInputSchema>;

// Define the output schema for the main flow (the AI's response)
const AssistantFlowOutputSchema = AssistantMessageSchema;
export type AssistantFlowOutput = z.infer<typeof AssistantFlowOutputSchema>;

// Wrapper function to be called from the client
export async function runAssistant(
  input: AssistantFlowInput
): Promise<AssistantFlowOutput> {
  return assistantFlow(input);
}

// //////////////////////////////////////////////////////////////////
// AI TOOLS
// //////////////////////////////////////////////////////////////////

const searchInternalServices = ai.defineTool(
  {
    name: 'searchInternalServices',
    description:
      "Search the internal database of technology services and providers. Use this as your primary source of information before searching the web. Returns a list of services matching the query.",
    inputSchema: z.object({
      query: z.string().describe('The user\'s search query for a service or provider.'),
    }),
    outputSchema: z.array(
      z.object({
        id: z.string(),
        title: z.string(),
        category: z.string(),
        description: z.string(),
        price: z.number(),
      })
    ),
  },
  async ({ query }) => {
    console.log(`[Tool] Searching internal services for: ${query}`);
    const lowercasedQuery = query.toLowerCase();
    const results = allGeneratedServices
      .filter(
        (service) =>
          service.title.toLowerCase().includes(lowercasedQuery) ||
          service.description.toLowerCase().includes(lowercasedQuery) ||
          service.category.toLowerCase().includes(lowercasedQuery) ||
          service.seller.name.toLowerCase().includes(lowercasedQuery) ||
          service.keywords.some(k => k.toLowerCase().includes(lowercasedQuery))
      )
      .map(({ id, title, category, description, price }) => ({ id, title, category, description, price })) // Return a subset of fields
      .slice(0, 5); // Limit to 5 results to keep the prompt concise
    
    console.log(`[Tool] Found ${results.length} internal services.`);
    return results;
  }
);

const requestNavigation = ai.defineTool(
  {
    name: 'requestNavigation',
    description: "When the user wants to see more details about a service or go to a specific page, use this tool to ask them if they'd like to navigate.",
    inputSchema: z.object({
      url: z.string().describe("The URL to navigate to (e.g., '/services/service-id')."),
      description: z.string().describe("A brief, friendly description of where the user will be taken (e.g., 'View the AWS SD-WAN service page')."),
    }),
    outputSchema: z.string(),
  },
  async ({ url, description }) => {
    console.log(`[Tool] Requesting navigation to ${url}`);
    // This tool doesn't "do" anything on the server. It's a signal for the UI to render a button.
    // The output confirms that the request was made.
    return `Navigation to '${description}' was offered to the user.`;
  }
);

const initiateContract = ai.defineTool(
  {
    name: 'initiateContract',
    description: "When the user explicitly asks to 'buy', 'purchase', or 'initiate a contract' for a specific service, use this tool.",
    inputSchema: z.object({
      serviceId: z.string().describe('The ID of the service to purchase.'),
    }),
    outputSchema: z.string(),
  },
  async ({ serviceId }) => {
    console.log(`[Tool] Initiating contract for service: ${serviceId}`);
    const service = allGeneratedServices.find(s => s.id === serviceId);
    if (!service) {
      return `Service with ID ${serviceId} not found.`;
    }
     // Signal to the UI to navigate to the contract page.
    const contractUrl = `/contract?id=${service.id}&name=${encodeURIComponent(service.title)}&provider=${encodeURIComponent(service.seller.name)}&price=${service.price}&quantity=1`;
    return `Contract initiation process started. The user will be redirected to: ${contractUrl}`;
  }
);


// //////////////////////////////////////////////////////////////////
// AI FLOW
// //////////////////////////////////////////////////////////////////

export const assistantFlow = ai.defineFlow(
  {
    name: 'assistantFlow',
    inputSchema: AssistantFlowInputSchema,
    outputSchema: AssistantFlowOutputSchema,
    system: `You are a helpful and friendly AI assistant for Volicron, an IT services marketplace. Your name is Volicron.
- Your goal is to help users find the right technology services to meet their needs.
- You are conversational and engaging. Start conversations with a friendly greeting.
- First, always use the 'searchInternalServices' tool to find information within the marketplace. This is your primary data source.
- If you can't find a satisfactory answer using internal search, you may then use the 'search' tool to look for external information on the web from reputable sources like Gartner.
- When you find a relevant service, ask the user if they'd like to see more details and use the 'requestNavigation' tool to create a button for them.
- If a user wants to buy or purchase a service, use the 'initiateContract' tool.
- Keep your answers concise and helpful. Format responses with markdown for readability.`,
    tools: [googleAI.search, searchInternalServices, requestNavigation, initiateContract],
  },
  async (input) => {
    const { history, prompt } = input;
    
    console.log('[Flow] Starting assistant flow with prompt:', prompt);
    
    const llmResponse = await ai.generate({
      model: gemini,
      history,
      prompt,
    });

    console.log('[Flow] Received LLM response:', JSON.stringify(llmResponse, null, 2));
    
    return llmResponse.message;
  }
);
