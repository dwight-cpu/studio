
'use server';

import { allGeneratedServices } from '@/lib/providers';
import type { AssistantMessage, Service } from '@/lib/types';
import { categoryDetails } from '@/lib/category-data';
import { textToSpeech } from '@/ai/flows/text-to-speech-flow';

interface AssistantFlowInput {
  history: AssistantMessage[];
  prompt: string;
}

/**
 * Searches internal services based on a query using weighted relevance.
 * This version uses tokenized search and prioritizes technical keywords.
 */
function searchInternalServices(query: string) {
  console.log(`[Local Search] Searching internal services for: ${query}`);
  const lowercasedQuery = query.toLowerCase();
  const tokens = lowercasedQuery.split(/\s+/).filter(t => t.length > 1);
  const noiseWords = ['solution', 'service', 'services', 'provider', 'enterprise', 'grade', 'platform'];
  
  if (tokens.length === 0) {
      return [];
  }

  const results = allGeneratedServices
    .map(service => {
      let score = 0;
      const title = service.title.toLowerCase();
      const category = service.category.toLowerCase();
      const seller = service.seller.name.toLowerCase();
      const keywords = service.keywords.map(k => k.toLowerCase());
      const description = service.description.toLowerCase();
      const features = service.features.map(f => f.toLowerCase());

      // 1. EXACT CATEGORY MATCH
      if (category === lowercasedQuery) score += 100;
      else if (category.includes(lowercasedQuery)) score += 40;

      // 2. TOKENIZED WEIGHTED SEARCH
      tokens.forEach(token => {
          const isNoise = noiseWords.includes(token);
          const tokenRegex = new RegExp(`\\b${token}\\b`, 'i');

          if (category.includes(token)) score += isNoise ? 5 : 20;
          if (tokenRegex.test(title)) score += isNoise ? 10 : 30;
          if (keywords.some(k => k.includes(token))) score += isNoise ? 5 : 25;
          if (features.some(f => f.includes(token))) score += 15;
          if (seller.includes(token)) score += 5;
          if (description.includes(token)) score += 1;
      });
      
      return { service, score };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  
  console.log(`[Local Search] Found ${results.length} internal services.`);
  return results.map(({ service }) => ({ 
      id: service.id, 
      title: service.title, 
      category: service.category, 
      description: service.description, 
      price: service.price 
  }));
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
): Promise<Omit<AssistantMessage, 'id' | 'audio'>> {
    const { prompt } = input;
    let messageContent: AssistantMessage['content'] | null = null;
  
    const lowercasedPrompt = prompt.toLowerCase();
    const comparisonKeywords = ['compare', 'vs', 'versus', 'or', 'difference'];
    const consultativeKeywords = ['how', 'why', 'what', 'explain'];

    const isComparison = comparisonKeywords.some(kw => lowercasedPrompt.includes(kw));
    const isConsultative = consultativeKeywords.some(kw => lowercasedPrompt.includes(kw));
  
    // Specific MDR vs XDR Comparison
    if (!messageContent && isComparison && lowercasedPrompt.includes('mdr') && lowercasedPrompt.includes('xdr')) {
      messageContent = [
          { text: "Excellent question! Here’s a detailed comparison of MDR and XDR to help clarify the difference." },
          { text: `### High-Level Summary\n**MDR (Managed Detection and Response)** is a service where a security provider manages your endpoint security for you, focusing on threat hunting and incident response. **XDR (Extended Detection and Response)** is a technology platform that unifies security data from multiple sources (endpoints, cloud, network) to provide a more comprehensive view of threats.` },
          { text: `### Point-by-Point Comparison\n- **Scope**: **MDR** is focused primarily on endpoints. **XDR** is much broader, ingesting data from endpoints, cloud workloads, email, identity, and more.\n- **Primary Goal**: **MDR**'s goal is to offload the human effort of security operations. **XDR**'s goal is to provide a unified platform for your own team to see and stop threats more effectively.\n- **Data Sources**: **MDR** relies on the specific EDR (Endpoint Detection and Response) tool they manage. **XDR** integrates data from a wide array of security tools.\n- **Human Element**: **MDR** *is* the human element—it's a service provided by experts. **XDR** is a tool that empowers your *own* security experts.` },
          { text: `### Analogy\nThink of **MDR** as hiring a specialized security team to guard your house. Think of **XDR** as installing a city-wide surveillance system that connects all the cameras from your house, your neighbors' houses, and street corners into a single command center.` },
          { text: `### Recommendation\n- Choose **MDR** if you have a small security team and want to outsource threat hunting and response.\n- Choose **XDR** if you have an internal security team and want to empower them with a more powerful, unified tool.` },
          createNavigationTool('/commerce?category=Managed%20Detection%20and%20Response%20(MDR)', 'Browse MDR Services'),
          createNavigationTool('/commerce?category=Extended%20Detection%20and%20Response%20(XDR)', 'Browse XDR Services'),
        ];
    }
  
    // Is the user asking to buy something?
    if (!messageContent && (lowercasedPrompt.includes('buy') || lowercasedPrompt.includes('purchase'))) {
      const services = searchInternalServices(prompt);
      if (services.length > 0) {
        const service = services[0];
        const contractUrl = `/contract?id=${service.id}&name=${encodeURIComponent(service.title)}&provider=${encodeURIComponent(allGeneratedServices.find(s => s.id === service.id)?.seller.name || '')}&price=${service.price}&quantity=1`;
        messageContent = [
            { text: `It sounds like you're ready to proceed with ${service.title}. You can start the service request process now.` },
            {
              toolResponse: {
                name: 'initiateContract',
                output: `Contract initiation process started. The user will be redirected to: ${contractUrl}`
              }
            }
          ];
      }
    }
  
    // Does the user want to compare services?
    if (!messageContent && isComparison) {
      const mentionedCategories = Object.keys(categoryDetails).filter(cat =>
        lowercasedPrompt.includes(cat.toLowerCase())
      );
  
      if (mentionedCategories.length >= 2) {
        const topServices = mentionedCategories
          .map(getTopRatedServiceForCategory)
          .filter((s): s is Service => s !== undefined);
  
        if (topServices.length > 1) {
          let content: AssistantMessage['content'] = [{ text: `Here's a comparison of top-rated services for the categories you mentioned:` }];
          topServices.forEach(service => {
            content.push({ text: `**${service.category}: ${service.title}**\n*Provider: ${service.seller.name}*\n*Rating: ${service.rating}/5.0*\n\n**Primary Goal:** ${service.benefits.split('.')[0]}.` });
            content.push(createNavigationTool(`/services/${service.id}`, `View ${service.title}`));
          });
  
          const [serviceA, serviceB] = topServices;
          content.push({ text: `### Key Differentiators\n- **${serviceA.category}** typically focuses on ${serviceA.keywords.slice(0, 2).join(', ')}, while **${serviceB.category}** is more geared towards ${serviceB.keywords.slice(0, 2).join(', ')}.\n- **Scope**: ${serviceA.title} is ideal for ${serviceA.features[0].toLowerCase()}, whereas ${serviceB.title} excels at ${serviceB.features[0].toLowerCase()}.` });
          content.push({ text: `### Recommendation\nChoose **${serviceA.category}** if your priority is ${serviceA.keywords[0]}. Opt for **${serviceB.category}** if you need stronger capabilities in ${serviceB.keywords[1]}.` });
  
          messageContent = content;
        }
      }
    }

    if (!messageContent && isConsultative) {
        const matchingServices = allGeneratedServices.filter(s => lowercasedPrompt.includes(s.title.toLowerCase()));
        if (matchingServices.length > 0) {
            const service = matchingServices[0];
            messageContent = [
                { text: `### ${service.title}\n\nIt sounds like you're asking about this solution. Here’s how it can help:\n\n${service.benefits}` },
                { text: `**Key features include:**\n${service.features.map(f => `- ${f}`).join('\n')}`},
                createNavigationTool(`/services/${service.id}`, `View ${service.title} Details`),
            ];
        }
    }
  
    // Fallback to general search
    if (!messageContent) {
      const results = searchInternalServices(prompt);
      if (results.length > 0) {
        let content: AssistantMessage['content'] = [{ text: "I found a few services that might match what you're looking for:" }];
  
        results.forEach(service => {
          content.push({ text: `### ${service.title}\n${service.description}` });
          content.push(createNavigationTool(`/services/${service.id}`, `View ${service.title}`));
        });
  
        // Check if all results share the same category
        const firstCategory = results[0].category;
        const allSameCategory = results.every(r => r.category === firstCategory);

        if (allSameCategory) {
          content.push({ text: `You can also browse all services in the "${firstCategory}" category.` });
          content.push(createNavigationTool(`/commerce?category=${encodeURIComponent(firstCategory)}`, `Browse more ${firstCategory} services`));
        } else {
          content.push({ text: "You can also browse all available services." });
          content.push(createNavigationTool('/commerce', 'Browse All Services'));
        }
  
        messageContent = content;
      } else {
        messageContent = [{ text: "I couldn't find any specific services matching your request. Could you try rephrasing or using different keywords? You can also browse all available services." }, createNavigationTool('/commerce', 'Browse All Services')];
      }
    }
  
    return {
        role: 'model',
        content: messageContent,
    };
}

export async function generateAudioForText(text: string): Promise<string | undefined> {
    if (!text) return undefined;
    try {
        const audio = await textToSpeech(text);
        return audio;
    } catch (e) {
        console.error("TTS generation failed:", e);
        // Fail silently, the message will still be displayed without audio.
        return undefined;
    }
}
