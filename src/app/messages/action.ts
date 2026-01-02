'use server';

import { chat } from '@/ai/flows/chat-agent';
import { type AIStreamChunk } from 'genkit/ai';

export async function getAiChatResponse(
  history: { role: 'user' | 'model'; content: string }[]
) {
  const stream = await chat(history);

  // Convert the stream to a readable stream for the client
  return new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        if (chunk.content) {
            controller.enqueue(chunk.content);
        }
      }
      controller.close();
    },
  });
}
