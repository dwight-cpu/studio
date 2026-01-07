'use server';

import { allGeneratedServices } from '@/lib/providers';
import type { AssistantMessage } from '@/lib/types';

interface AssistantFlowInput {
  history: AssistantMessage[];
  prompt: string;
}

function searchInternalServices(query: string) {
  console.log(`[Local Search] Searching internal services for: ${query}`);
  const lowercasedQuery = query.toLowerCase();

  // Basic keyword matching
  const keywords = lowercasedQuery.split(' ').filter(k => k.length > 2);
  
  if (keywords.length === 0) {
      return [];
  }

  const results = allGeneratedServices
    .filter(
      (service) =>
        keywords.some(keyword => 
            service.title.toLowerCase().includes(keyword) ||
            service.description.toLowerCase().includes(keyword) ||
            service.category.toLowerCase().includes(keyword) ||
            service.seller.name.toLowerCase().includes(keyword) ||
            service.keywords.some(k => k.toLowerCase().includes(keyword))
        )
    )
    .map(({ id, title, category, description, price }) => ({ id, title, category, description, price }))
    .slice(0, 3); // Limit to 3 results
  
  console.log(`[Local Search] Found ${results.length} internal services.`);
  return results;
}

function createNavigationTool(url: string, description: string) {
    return {
        toolRequest: {
            name: 'requestNavigation',
            input: { url, description },
        }
    };
}


export async function runAssistant(
  input: AssistantFlowInput
): Promise<AssistantMessage> {
    const { prompt } = input;

    // Is the user asking to buy something?
    if (prompt.toLowerCase().includes('buy') || prompt.toLowerCase().includes('purchase')) {
        const services = searchInternalServices(prompt);
        if (services.length > 0) {
            const service = services[0];
            const contractUrl = `/contract?id=${service.id}&name=${encodeURIComponent(service.title)}&provider=${encodeURIComponent(allGeneratedServices.find(s=>s.id === service.id)?.seller.name || '')}&price=${service.price}&quantity=1`;
            return {
                role: 'model',
                content: [
                    { text: `It sounds like you're ready to proceed with ${service.title}. You can start the service request process now.` },
                    {
                         toolResponse: {
                            name: 'initiateContract',
                            output: `Contract initiation process started. The user will be redirected to: ${contractUrl}`
                        }
                    }
                ]
            };
        }
    }


    const results = searchInternalServices(prompt);

    if (results.length > 0) {
        let content: any[] = [{ text: "I found a few services that might match what you're looking for:" }];
        
        results.forEach(service => {
            content.push({ text: `**${service.title}**: ${service.description.substring(0, 100)}...` });
            content.push(createNavigationTool(`/services/${service.id}`, `View ${service.title}`));
        });

        content.push({text: "You can also browse all options in the commerce space."});
        content.push(createNavigationTool('/commerce', 'Go to Commerce Space'));

        return {
            role: 'model',
            content: content
        };
    }

    return {
        role: 'model',
        content: [{ text: "I couldn't find any specific services matching your request. Could you try rephrasing or using different keywords? You can also browse all available services." }, createNavigationTool('/services', 'Browse All Services')]
    };
}
