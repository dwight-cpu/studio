'use server';

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';
import {WaveFile} from 'wavefile';

async function toWav(pcmData: Buffer): Promise<string> {
  const wav = new WaveFile();
  wav.fromScratch(1, 24000, '16', pcmData);
  return wav.toBase64();
}

export const textToSpeech = ai.defineFlow(
  {
    name: 'textToSpeech',
    inputSchema: z.string(),
    outputSchema: z.string(),
  },
  async query => {
    const {media} = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'gemini-pro-audio-en-us-neural2-f'}, // A pleasant female voice
          },
        },
      },
      prompt: query,
    });
    if (!media) {
      throw new Error('no media returned');
    }
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    const base64Wav = await toWav(audioBuffer);
    return `data:audio/wav;base64,${base64Wav}`;
  }
);
