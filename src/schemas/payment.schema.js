import z from 'zod';

export const createPaymentSchema = z.object({
  body: z.object({
    clienteid: z
      .string({
        required_error: 'El campo clienteid es obligatorio',
        invalid_type_error: 'El campo clienteid debe ser un cadena',
      })
      .min(1, { message: 'El campo clienteid es obligatorio' }),
    numerodocumento: z
      .string({
        required_error: 'El campo numerodocumento es obligatorio',
        invalid_type_error: 'El campo numerodocumento debe ser un cadena',
      })
      .min(1, { message: 'El campo numerodocumento es obligatorio' }),
    email: z
      .string({ required_error: 'El campo email es obligatorio' })
      .email({ message: 'El campo email debe ser un correo válido' })
      .min(1, { message: 'El campo email es obligatorio' }),
    fecha: z
      .string({ required_error: 'El campo fecha es obligatorio' })
      .regex(/^\d{2}\/\d{2}\/\d{4}$/, { message: 'El campo de fecha no tiene el formato correcto DD/MM/YYYY' })
      .min(1, { message: 'El campo fecha es obligatorio' }),
    metodopago: z
      .string({
        required_error: 'El campo metodopago es obligatorio',
        invalid_type_error: 'El campo metodopago debe ser un cadena numérica',
      })
      .min(1, { message: 'El campo metodopago es obligatorio' })
      .pipe(z.coerce.number({ invalid_type_error: 'El campo metodopago debe ser un número' })),
    amount: z
      .string({
        required_error: 'El campo amount es obligatorio',
        invalid_type_error: 'El campo amount debe ser un cadena numérica',
      })
      .min(1, { message: 'El campo amount es obligatorio' })
      .pipe(z.coerce.number({ invalid_type_error: 'El campo amount debe ser un número' })),
    nota: z
      .string({
        required_error: 'El campo nota es obligatorio',
        invalid_type_error: 'El campo nota debe ser un cadena',
      })
      .min(1, { message: 'El campo nota es obligatorio' }),
  }),
});
