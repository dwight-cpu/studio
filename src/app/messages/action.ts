'use server';

import { services } from '@/lib/data';
import type { Service } from '@/lib/types';

function searchServices(query: string): Service[] {
  if (!query) {
    return [];
  }
  const lowerCaseQuery = query.toLowerCase();
  
  const matchingServices = services.filter(service => 
    service.title.toLowerCase().includes(lowerCaseQuery) ||
    service.category.toLowerCase().includes(lowerCaseQuery) ||
    service.description.toLowerCase().includes(lowerCaseQuery) ||
    service.seller.name.toLowerCase().includes(lowerCaseQuery)
  );

  return matchingServices;
}

function generateResponse(query: string): string {
    const results = searchServices(query);

    if (results.length === 0) {
        return "I couldn't find any services matching that query. Please try searching for something else, like 'SD-WAN', 'security', or 'cloud'.";
    }

    let response = "I found a few services that might be a good fit for you:\n\n";

    results.slice(0, 5).forEach(service => { // Limit to 5 results
        response += `*   **[${service.title}](/services/${service.id})** by ${service.seller.name} - *${service.category}*\n`;
    });
    
    if (results.length > 5) {
        response += "\nThere are more results available. Try refining your search if these aren't quite right.";
    }

    return response;
}

export async function getAiChatResponse(
  history: { role: 'user' | 'model'; content: string }[]
) {
  try {
    const userQuery = history.findLast(m => m.role === 'user')?.content || '';
    const responseText = generateResponse(userQuery);

    // Convert the text response to a ReadableStream for the client
    return new ReadableStream({
      start(controller) {
        const encoder = new TextEncoder();
        controller.enqueue(encoder.encode(responseText));
        controller.close();
      },
    });

  } catch (error) {
    console.error('Error in getAiChatResponse:', error);
    // Return a stream that emits an error message
    return new ReadableStream({
      start(controller) {
        const encoder = new TextEncoder();
        controller.enqueue(encoder.encode('Sorry, an unexpected error occurred on the server.'));
        controller.close();
      }
    });
  }
}
