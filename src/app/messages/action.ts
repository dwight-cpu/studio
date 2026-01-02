'use server';

import { chat } from '@/ai/flows/chat-agent';

export async function getAiChatResponse(
  history: { role: 'user' | 'model'; content: string }[]
) {
  // The logic has been moved into the `chat` function in the flow file
  // to resolve a Next.js module factory error.
  return chat(history);
}
