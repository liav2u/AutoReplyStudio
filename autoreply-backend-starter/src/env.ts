import { z } from 'zod';

const schema = z.object({
  DATABASE_URL: z.string().url(),
  OPENAI_API_KEY: z.string().min(1),
  APP_BASE_URL: z.string().url(),
  WHATSAPP_VERIFY_TOKEN: z.string().optional(),
  WHATSAPP_APP_SECRET: z.string().optional(),
  WHATSAPP_BUSINESS_PHONE_ID: z.string().optional(),
  WHATSAPP_TOKEN: z.string().optional(),
  STRIPE_SECRET_KEY: z.string().optional(),
  SMTP_URL: z.string().optional(),
});

export const ENV = schema.parse(process.env);
