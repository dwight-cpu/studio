'use server';

import { chat } from '@/ai/flows/chat-agent';
import type { AIStreamChunk } from 'genkit/ai';

export async function getAiChatResponse(
  history: { role: 'user' | 'model'; content: string }[]
) {
  try {
    const result = await chat(history);
    const stream = (await result.toTextStream()).getReader();
    
    // Convert the AI stream to a ReadableStream for the client
    return new ReadableStream({
      async start(controller) {
        const decoder = new TextDecoder();
        try {
          while (true) {
            const { value, done } = await stream.read();
            if (done) {
              break;
            }
             // Instead of parsing, we just decode and send the text content
            const decodedChunk = decoder.decode(value, { stream: true });
            // The chunk may contain other data, we just want the text part.
            // A more robust solution would parse the SSE format if needed,
            // but for simple text streaming this is often sufficient.
            controller.enqueue(decodedChunk);
          }
        } catch (error) {
          console.error('Error while reading stream:', error);
          controller.error(error);
        } finally {
          controller.close();
        }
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
