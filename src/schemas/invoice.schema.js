import z from 'zod';

const detalleSchema = z.object({
  item: z
    .string({
      required_error: 'El campo item es obligatorio',
      invalid_type_error: 'El campo item debe ser un cadena numérica',
    })
    .min(1, { message: 'El campo item es obligatorio' })
    .pipe(z.coerce.number({ invalid_type_error: 'El campo item debe ser un número' })),
  quantity: z
    .string({
      required_error: 'El campo quantity es obligatorio',
      invalid_type_error: 'El campo quantity debe ser un cadena numérica',
    })
    .min(1, { message: 'El campo quantity es obligatorio' })
    .pipe(z.coerce.number({ invalid_type_error: 'El campo quantity debe ser un número' })),
  rate: z
    .string({
      required_error: 'El campo rate es obligatorio',
      invalid_type_error: 'El campo rate debe ser un cadena numérica',
    })
    .min(1, { message: 'El campo rate es obligatorio' })
    .pipe(z.coerce.number({ invalid_type_error: 'El campo rate debe ser un número' })),
  amount: z
    .string({
      required_error: 'El campo amount es obligatorio',
      invalid_type_error: 'El campo amount debe ser un cadena numérica',
    })
    .min(1, { message: 'El campo amount es obligatorio' })
    .pipe(z.coerce.number({ invalid_type_error: 'El campo amount debe ser un número' })),
});

export const createInvoiceSchema = z.object({
  body: z.object({
    clienteid: z
      .string({
        required_error: 'El campo clienteid es obligatorio',
        invalid_type_error: 'El campo clienteid debe ser un cadena numérica',
      })
      .min(1, { message: 'El campo clienteid es obligatorio' })
      .pipe(z.coerce.number({ invalid_type_error: 'El campo clienteid debe ser un número' })),
    numerodocumento: z
      .string({
        required_error: 'El campo numerodocumento es obligatorio',
        invalid_type_error: 'El campo numerodocumento debe ser un cadena numérica',
      })
      .min(1, { message: 'El campo numerodocumento es obligatorio' })
      .pipe(z.coerce.number({ invalid_type_error: 'El campo numerodocumento debe ser un número' })),
    email: z
      .string({ required_error: 'El campo email es obligatorio' })
      .email({ message: 'El campo email debe ser un correo válido' })
      .min(1, { message: 'El campo email es obligatorio' }),
    fecha: z
      .string({ required_error: 'El campo fecha es obligatorio' })
      .regex(/^\d{2}\/\d{2}\/\d{4}$/, { message: 'El campo de fecha no tiene el formato correcto DD/MM/YYYY' }),
    ubicacion: z
      .string({
        required_error: 'El campo ubicacion es obligatorio',
        invalid_type_error: 'El campo ubicacion debe ser un cadena numérica',
      })
      .min(1, { message: 'El campo ubicacion es obligatorio' })
      .pipe(z.coerce.number({ invalid_type_error: 'El campo ubicacion debe ser un número' })),
    tipofactura: z
      .string({
        required_error: 'El campo ubicacion es obligatorio',
        invalid_type_error: 'El campo ubicacion debe ser un cadena numérica',
      })
      .min(1, { message: 'El campo ubicacion es obligatorio' })
      .pipe(z.coerce.number({ invalid_type_error: 'El campo ubicacion debe ser un número' })),
    mediospago: z
      .string({
        required_error: 'El campo mediospago es obligatorio',
        invalid_type_error: 'El campo mediospago debe ser un cadena numérica',
      })
      .min(1, { message: 'El campo mediospago es obligatorio' })
      .pipe(z.coerce.number({ invalid_type_error: 'El campo mediospago debe ser un número' })),
    numerodelineas: z
      .string({
        required_error: 'El campo numerodelineas es obligatorio',
        invalid_type_error: 'El campo numerodelineas debe ser un cadena numérica',
      })
      .min(1, { message: 'El campo numerodelineas es obligatorio' })
      .pipe(z.coerce.number({ invalid_type_error: 'El campo numerodelineas debe ser un número' })),
    detalle: z
      .array(detalleSchema, {
        required_error: 'El campo detalle es obligatorio',
        invalid_type_error: 'El campo detalle debe ser un arreglo',
      })
      .nonempty({ message: 'El campo detalle debe contener al menos un artículo' }),
  }),
});
