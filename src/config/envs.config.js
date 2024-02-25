import { envsSchema } from '../schemas/index.js';

const envServer = envsSchema.safeParse({
  BASE_URL: process.env.BASE_URL,
  PORT: process.env.PORT,
  CONSUMER_KEY: process.env.CONSUMER_KEY,
  CONSUMER_SECRET: process.env.CONSUMER_SECRET,
  TOKEN_KEY: process.env.TOKEN_KEY,
  TOKEN_SECRET: process.env.TOKEN_SECRET,
  REALM: process.env.REALM,
  NETSUITE_BASE_URL: process.env.NETSUITE_BASE_URL,
});

if (!envServer.success) {
  console.error(envServer.error.issues);
  process.exit(1);
}

export const envs = envServer.data;
