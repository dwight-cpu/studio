
'use server';

import { allGeneratedServices } from '@/lib/providers';
import type { AssistantMessage, Service } from '@/lib/types';
import { categoryDetails } from '@/lib/category-data';

interface AssistantFlowInput {
  history: AssistantMessage[];
  prompt: string;
}

/**
 * Searches internal services based on a query.
 * This version performs a more precise, whole-word search on titles and categories.
 */
function searchInternalServices(query: string) {
  console.log(`[Local Search] Searching internal services for: ${query}`);
  const lowercasedQuery = query.toLowerCase();

  // Create a set of unique, significant keywords from the user's query.
  const queryWords = new Set(lowercasedQuery.split(' ').filter(k => k.length > 2));
  
  if (queryWords.size === 0) {
      return [];
  }

  const results = allGeneratedServices
    .map(service => {
      // Create a searchable text block for each service.
      const searchableText = [
        service.title.toLowerCase(),
        service.description.toLowerCase(),
        service.category.toLowerCase(),
        service.seller.name.toLowerCase(),
        ...service.keywords.map(k => k.toLowerCase())
      ].join(' ');
      
      // Prioritize matches in title and category.
      const titleCategoryText = `${service.title.toLowerCase()} ${service.category.toLowerCase()}`;

      let score = 0;
      queryWords.forEach(word => {
        // Use regex with word boundaries `\b` for more precise matching.
        const wordRegex = new RegExp(`\\b${word}\\b`);
        if (wordRegex.test(titleCategoryText)) {
            score += 2; // Higher score for matches in title or category.
        } else if (wordRegex.test(searchableText)) {
            score += 1;
        }
      });
      
      return { service, score };
    })
    .filter(item => item.score > 0) // Only include items that have at least one match.
    .sort((a, b) => b.score - a.score) // Sort by the calculated score.
    .map(item => item.service) // Extract the original service object.
    .slice(0, 3); // Limit to the top 3 results.
  
  console.log(`[Local Search] Found ${results.length} internal services.`);
  return results.map(({ id, title, category, description, price }) => ({ id, title, category, description, price }));
}


function getTopRatedServiceForCategory(category: string): Service | undefined {
    const servicesForCategory = allGeneratedServices.filter(
        service => service.category.toLowerCase() === category.toLowerCase()
    );

    if (servicesForCategory.length === 0) return undefined;

    // Sort by rating (desc) and then by reviews (desc) as a tie-breaker
    return servicesForCategory.sort((a, b) => {
        if (a.rating !== b.rating) {
            return b.rating - a.rating;
        }
        return b.reviews - a.reviews;
    })[0];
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
    const lowercasedPrompt = prompt.toLowerCase();

    // Is the user asking to buy something?
    if (lowercasedPrompt.includes('buy') || lowercasedPrompt.includes('purchase')) {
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
    
    // Does the user want to compare services?
    const comparisonKeywords = ['compare', 'vs', 'versus', 'or'];
    const isComparison = comparisonKeywords.some(kw => lowercasedPrompt.includes(kw));

    if (isComparison) {
        const mentionedCategories = Object.keys(categoryDetails).filter(cat => 
            lowercasedPrompt.includes(cat.toLowerCase())
        );

        if (mentionedCategories.length >= 2) {
            const topServices = mentionedCategories
                .map(getTopRatedServiceForCategory)
                .filter((s): s is Service => s !== undefined);
            
            if (topServices.length > 0) {
                 let content: any[] = [{ text: `Here's a comparison of top-rated services for the categories you mentioned:` }];
                 topServices.forEach(service => {
                    content.push({ text: `**${service.category}: ${service.title}**\n*Provider: ${service.seller.name}*\n*Rating: ${service.rating}/5.0*` });
                    content.push(createNavigationTool(`/services/${service.id}`, `View ${service.title}`));
                });
                return { role: 'model', content };
            }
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
