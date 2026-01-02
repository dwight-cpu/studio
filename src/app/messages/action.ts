'use server';

import { chat } from '@/ai/flows/chat-agent';

export async function getAiChatResponse(
  history: { role: 'user' | 'model'; content: string }[]
) {
  try {
    const { stream, response } = await chat(history);

    // Convert the AI stream to a ReadableStream for the client
    return new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        try {
          // Iterate over the stream to get chunks
          for await (const chunk of stream) {
            // We only care about the text part for the client UI
            const text = chunk.text;
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          // The `response` promise resolves when the generation is complete.
          // We can await it to ensure tools are finished before closing the stream.
          await response;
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
