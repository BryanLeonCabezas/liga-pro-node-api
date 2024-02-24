import { envsSchema } from '../schemas/envs.schema.js';

const envServer = envsSchema.safeParse({
  BASE_URL: process.env.BASE_URL,
  PORT: process.env.PORT,
  CONSUMER_KEY: process.env.CONSUMER_KEY,
  CONSUMER_SECRET: process.env.CONSUMER_SECRET,
  TOKEN_KEY: process.env.TOKEN_KEY,
  TOKEN_SECRET: process.env.TOKEN_SECRET,
  REALM: process.env.REALM,
  CLIENT_ENDPOINT: process.env.CLIENT_ENDPOINT,
  INVOICE_ENDPOINT: process.env.INVOICE_ENDPOINT,
  PAYMENT_ENDPOINT: process.env.PAYMENT_ENDPOINT,
});

if (!envServer.success) {
  console.error(envServer.error.issues);
  process.exit(1);
}

export const envs = envServer.data;
