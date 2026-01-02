'use server';

import { chat } from '@/ai/flows/chat-agent';

export async function getAiChatResponse(
  history: { role: 'user' | 'model'; content: string }[]
) {
  const stream = await chat(history);
  const decoder = new TextDecoder();

  // Convert the stream to a readable stream for the client
  return new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        if (chunk.content) {
          const textContent = chunk.content.map(c => c.text || '').join('');
          controller.enqueue(new TextEncoder().encode(textContent));
        }
      }
      controller.close();
    },
  });
}
