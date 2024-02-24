import z from 'zod';

export const envsSchema = z.object({
  BASE_URL: z.string(),
  PORT: z.string(),
  CONSUMER_KEY: z.string(),
  CONSUMER_SECRET: z.string(),
  TOKEN_KEY: z.string(),
  TOKEN_SECRET: z.string(),
  REALM: z.string(),
  CLIENT_ENDPOINT: z.string().url(),
  INVOICE_ENDPOINT: z.string().url(),
  PAYMENT_ENDPOINT: z.string().url(),
});
