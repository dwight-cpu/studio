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
import { system } from 'genkit/ai';

const getServiceProviders = ai.defineTool(
  {
    name: 'getServiceProviders',
    description: 'Returns a list of service providers that match the given query.',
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
    const lowerCaseQuery = input.query.toLowerCase();
    const matchingServices = services.filter(service => 
        service.title.toLowerCase().includes(lowerCaseQuery) ||
        service.category.toLowerCase().includes(lowerCaseQuery) ||
        service.description.toLowerCase().includes(lowerCaseQuery) ||
        service.seller.name.toLowerCase().includes(lowerCaseQuery)
    );
    
    return matchingServices.map(service => ({
      id: service.id,
      title: service.title,
      category: service.category,
      sellerName: service.seller.name,
    }));
  }
);


export async function chat(history: { role: 'user' | 'model'; content: string }[]) {
  
  const systemPrompt = `You are a helpful AI assistant for Volicron IT Marketplace. 
            Your goal is to help users find the right technology services for their needs.
            You can use the getServiceProviders tool to find services.
            When you recommend a service, provide a link to the service page, e.g., '/services/[id]'.
            Be friendly and conversational.`;
  
  const { stream } = await ai.generateStream({
    model: 'googleai/gemini-1.5-flash',
    system: systemPrompt,
    messages: history.map(msg => ({ role: msg.role, content: [{text: msg.content}] })),
    tools: [getServiceProviders],
  });
  return stream;
}
