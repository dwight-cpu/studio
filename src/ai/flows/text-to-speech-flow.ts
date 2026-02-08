'use server';
/**
 * @fileOverview Converts text to speech using Google's generative AI.
 *
 * - textToSpeech - A function that takes text and returns a WAV audio data URI.
 */
import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { z } from 'genkit';
import { Wav } from 'wavefile';

function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): string {
  const wav = new Wav();
  // The bit depth is determined by the sample width in bytes (e.g., 2 bytes = 16 bits).
  const bitDepth = (sampleWidth * 8).toString() as '8' | '16' | '24' | '32';
  wav.fromScratch(channels, rate, bitDepth, pcmData);
  return wav.toBase64();
}

const textToSpeechFlow = ai.defineFlow(
  {
    name: 'textToSpeechFlow',
    inputSchema: z.string(),
    outputSchema: z.object({
        audio: z.string().describe("The base64 encoded WAV audio data URI."),
    }),
  },
  async (text) => {
    if (!text) {
        return { audio: '' };
    }
    
    const { media } = await ai.generate({
        model: googleAI.model('gemini-2.5-flash-preview-tts'),
        config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
            voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Algenib' },
            },
            },
        },
        prompt: text,
    });
    
    if (!media?.url) {
      throw new Error('No audio media returned from TTS model.');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    
    const wavBase64 = toWav(audioBuffer);

    return {
      audio: 'data:audio/wav;base64,' + wavBase64,
    };
  }
);


export async function textToSpeech(text: string): Promise<{ audio: string }> {
    return textToSpeechFlow(text);
}
