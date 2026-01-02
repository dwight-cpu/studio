'use server';

import { chat } from '@/ai/flows/chat-agent';

export async function getAiChatResponse(
  history: { role: 'user' | 'model'; content: string }[]
) {
  try {
    const result = await chat(history);
    const stream = result.toTextStream();
    
    // Convert the AI stream to a ReadableStream for the client
    return new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        for await (const chunk of stream) {
          controller.enqueue(encoder.encode(chunk));
        }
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
