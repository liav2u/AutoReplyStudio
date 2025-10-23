import OpenAI from 'openai';
import { ENV } from '../env.js';

const client = new OpenAI({ apiKey: ENV.OPENAI_API_KEY });

export async function generateReply({
  businessType,
  language,
  tone,
  messageText,
  context,
}: {
  businessType: string;
  language: 'Hebrew' | 'English';
  tone: string;
  messageText: string;
  context?: string;
}) {
  const system = `You help a ${businessType} reply to clients in ${language}. Voice: ${tone}. Keep it short and warm. Reply for WhatsApp.`;
  const user = `Client message: "${messageText}". Context: ${context || 'N/A'}.`;

  const res = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    temperature: 0.6,
  });

  return res.choices[0]?.message?.content?.trim() || '';
}
