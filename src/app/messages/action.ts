'use server';

import { chat } from '@/ai/flows/chat-agent';

export async function getAiChatResponse(
  history: { role: 'user' | 'model'; content: string }[]
) {
  try {
    const { stream, response } = await chat(history);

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
