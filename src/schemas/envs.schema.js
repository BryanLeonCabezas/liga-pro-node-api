import z from 'zod';

export const envsSchema = z.object({
  BASE_URL: z
    .string({ required_error: 'La variable de entorno BASE_URL es obligatoria' })
    .url({ message: 'La variable de entorno BASE_URL debe ser una url válida' })
    .min(1, { message: 'La variable de entorno BASE_URL es obligatoria' }),
  PORT: z
    .string({ required_error: 'La variable de entorno PORT es obligatoria' })
    .min(1, { message: 'La variable de entorno PORT es obligatoria' }),
  CONSUMER_KEY: z
    .string({ required_error: 'La variable de entorno CONSUMER_KEY es obligatoria' })
    .min(1, { message: 'La variable de entorno CONSUMER_KEY es obligatoria' }),
  CONSUMER_SECRET: z
    .string({ required_error: 'La variable de entorno CONSUMER_SECRET es obligatoria' })
    .min(1, { message: 'La variable de entorno CONSUMER_SECRET es obligatoria' }),
  TOKEN_KEY: z
    .string({ required_error: 'La variable de entorno TOKEN_KEY es obligatoria' })
    .min(1, { message: 'La variable de entorno TOKEN_KEY es obligatoria' }),
  TOKEN_SECRET: z
    .string({ required_error: 'La variable de entorno TOKEN_SECRET es obligatoria' })
    .min(1, { message: 'La variable de entorno TOKEN_SECRET es obligatoria' }),
  REALM: z
    .string({ required_error: 'La variable de entorno REALM es obligatoria' })
    .min(1, { message: 'La variable de entorno REALM es obligatoria' }),
  CLIENT_ENDPOINT: z
    .string({ required_error: 'La variable de entorno CLIENT_ENDPOINT es obligatoria' })
    .url({ message: 'La variable de entorno CLIENT_ENDPOINT debe ser una url válida' })
    .min(1, { message: 'La variable de entorno CLIENT_ENDPOINT es obligatoria' }),
  INVOICE_ENDPOINT: z
    .string({ required_error: 'La variable de entorno INVOICE_ENDPOINT es obligatoria' })
    .url({ message: 'La variable de entorno INVOICE_ENDPOINT debe ser una url válida' })
    .min(1, { message: 'La variable de entorno INVOICE_ENDPOINT es obligatoria' }),
  PAYMENT_ENDPOINT: z
    .string({ required_error: 'La variable de entorno PAYMENT_ENDPOINT es obligatoria' })
    .url({ message: 'La variable de entorno PAYMENT_ENDPOINT debe ser una url válida' })
    .min(1, { message: 'La variable de entorno PAYMENT_ENDPOINT es obligatoria' }),
});
