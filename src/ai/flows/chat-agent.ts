'use server';
/**
 * @fileOverview An agentic AI chatbot for the Volicron IT Marketplace.
 *
 * - chat - A function that handles the chat conversation.
 * - getServiceProviders - A tool that allows the AI to search for service providers.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { services } from '@/lib/data';

const getServiceProviders = ai.defineTool(
  {
    name: 'getServiceProviders',
    description: 'Returns a list of service providers that match the given query. Use this to answer any questions about technology services offered in the marketplace.',
    inputSchema: z.object({
      query: z.string().describe('The user\'s search query for a service provider. e.g. "cloud services", "voip", "security"'),
    }),
    outputSchema: z.array(
      z.object({
        id: z.string(),
        title: z.string(),
        category: z.string(),
        sellerName: z.string(),
      })
    ),
  },
  async (input) => {
    console.log(`Tool getServiceProviders called with query: ${input.query}`);
    if (!input.query) {
        return [];
    }
    const lowerCaseQuery = input.query.toLowerCase();
    
    const matchingServices = services.filter(service => 
        service.title.toLowerCase().includes(lowerCaseQuery) ||
        service.category.toLowerCase().includes(lowerCaseQuery) ||
        service.description.toLowerCase().includes(lowerCaseQuery) ||
        service.seller.name.toLowerCase().includes(lowerCaseQuery)
    );
    
    if (!matchingServices) {
        return [];
    }

    return matchingServices.map(service => ({
      id: service.id,
      title: service.title,
      category: service.category,
      sellerName: service.seller.name,
    }));
  }
);

const chatPrompt = ai.definePrompt(
    {
        name: 'chatPrompt',
        model: 'googleai/gemini-1.5-flash',
        tools: [getServiceProviders],
        system: `You are a friendly and helpful AI assistant for Volicron IT Marketplace. 
            Your goal is to help users find the right technology services for their business needs.
            You MUST use the getServiceProviders tool to find and recommend services based on the user's query.
            When you recommend a service, provide a link to the service page using its ID, for example: '/services/[id]'.
            Be conversational and proactive in helping the user.`,
    }
)

const chatFlow = ai.defineFlow(
    {
        name: 'chatFlow',
        inputSchema: z.array(z.object({ role: z.enum(['user', 'model']), content: z.array(z.object({ text: z.string() }))})),
        outputSchema: z.any(),
    },
    async (messages) => {
        return await ai.run(chatPrompt, {
            stream: true,
            input: {
                messages,
            }
        });
    }
);

export async function chat(history: { role: 'user' | 'model'; content: string }[]) {
  
  const formattedHistory = history.map(msg => ({
    role: msg.role,
    content: [{ text: msg.content }],
  }));

  try {
    const { stream, response } = await chatFlow(formattedHistory);
    
    const readableStream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        for await (const chunk of stream) {
          const text = chunk.text;
          if (text) {
            controller.enqueue(encoder.encode(text));
          }
        }
        controller.close();
      },
    });
    
    // Ensure the server-side part of the flow completes.
    await response;

    return readableStream;

  } catch (error) {
    console.error('Error in getAiChatResponse:', error);
    return new ReadableStream({
      start(controller) {
        const encoder = new TextEncoder();
        controller.enqueue(encoder.encode('Sorry, an unexpected error occurred on the server.'));
        controller.close();
      }
    });
  }
}
