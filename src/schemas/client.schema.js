import z from 'zod';

export const createClienSchema = z.object({
  body: z.object({
    companyname: z
      .string({
        required_error: 'El campo companyname es obligatorio',
        invalid_type_error: 'El campo companyname debe ser un cadena',
      })
      .min(1, { message: 'El campo companyname es obligatorio' }),
    codigodocumento: z
      .string({
        required_error: 'El campo codigodocumento es obligatorio',
        invalid_type_error: 'El campo codigodocumento debe ser un cadena numérica',
      })
      .min(1, { message: 'El campo codigodocumento es obligatorio' })
      .pipe(z.coerce.number({ invalid_type_error: 'El campo codigodocumento debe ser un número' })),
    numerodocumento: z
      .string({
        required_error: 'El campo numerodocumento es obligatorio',
        invalid_type_error: 'El campo numerodocumento debe ser un cadena',
      })
      .min(1, { message: 'El campo numerodocumento es obligatorio' }),
    subsidiary: z
      .string({
        required_error: 'El campo subsidiary es obligatorio',
        invalid_type_error: 'El campo subsidiary debe ser un cadena numérica',
      })
      .min(1, { message: 'El campo subsidiary es obligatorio' })
      .pipe(z.coerce.number({ invalid_type_error: 'El campo subsidiary debe ser un número' })),
    email: z
      .string({ required_error: 'El campo email es obligatorio' })
      .email({ message: 'El campo email debe ser un correo válido' })
      .min(1, { message: 'El campo email es obligatorio' }),
    phone: z
      .string({
        required_error: 'El campo phone es obligatorio',
        invalid_type_error: 'El campo phone debe ser un cadena',
      })
      .min(1, { message: 'El campo phone es obligatorio' }),
    terms: z
      .string({
        required_error: 'El campo terms es obligatorio',
        invalid_type_error: 'El campo terms debe ser un cadena numérica',
      })
      .min(1, { message: 'El campo terms es obligatorio' })
      .pipe(z.coerce.number({ invalid_type_error: 'El campo terms debe ser un número' })),
    address: z
      .string({
        required_error: 'El campo address es obligatorio',
        invalid_type_error: 'El campo address debe ser un cadena',
      })
      .min(1, { message: 'El campo address es obligatorio' }),
    country: z
      .string({
        required_error: 'El campo country es obligatorio',
        invalid_type_error: 'El campo country debe ser un cadena',
      })
      .min(1, { message: 'El campo country es obligatorio' }),
    state: z
      .string({
        required_error: 'El campo state es obligatorio',
        invalid_type_error: 'El campo state debe ser un cadena',
      })
      .min(1, { message: 'El campo state es obligatorio' }),
    city: z
      .string({
        required_error: 'El campo city es obligatorio',
        invalid_type_error: 'El campo city debe ser un cadena',
      })
      .min(1, { message: 'El campo city es obligatorio' }),
  }),
});
