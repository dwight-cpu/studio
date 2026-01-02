'use server';

import { chat } from '@/ai/flows/chat-agent';

export async function getAiChatResponse(
  history: { role: 'user' | 'model'; content: string }[]
) {
  const stream = await chat(history);

  // Convert the stream to a readable stream for the client
  return new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        if (chunk.content) {
            const encoded = new TextEncoder().encode(JSON.stringify(chunk.content));
            controller.enqueue(encoded);
        }
      }
      controller.close();
    },
  });
}
