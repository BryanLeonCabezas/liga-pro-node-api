import z from 'zod';

const detalleSchema = z.object({
  item: z
    .number({
      required_error: 'El campo item del detalle es obligatorio',
      invalid_type_error: 'El campo item del detalle debe ser un número',
    })
    .min(1, { message: 'El campo item del detalle es obligatorio' }),
  quantity: z
    .number({
      required_error: 'El campo quantity del detalle es obligatorio',
      invalid_type_error: 'El campo quantity del detalle debe ser un número',
    })
    .min(1, { message: 'El campo quantity del detalle es obligatorio' }),
  rate: z
    .number({
      required_error: 'El campo rate del detalle es obligatorio',
      invalid_type_error: 'El campo rate del detalle debe ser un número',
    })
    .min(1, { message: 'El campo rate del detalle es obligatorio' }),
  amount: z
    .number({
      required_error: 'El campo amount del detalle es obligatorio',
      invalid_type_error: 'El campo amount del detalle debe ser un número',
    })
    .min(1, { message: 'El campo amount del detalle es obligatorio' }),
});

export const createInvoiceSchema = z.object({
  body: z.object({
    clienteid: z
      .string({
        required_error: 'El campo clienteid es obligatorio',
        invalid_type_error: 'El campo clienteid debe ser un cadena',
      })
      .min(1, { message: 'El campo clienteid es obligatorio' }),
    numerodocumento: z
      .number({
        required_error: 'El campo numerodocumento es obligatorio',
        invalid_type_error: 'El campo numerodocumento debe ser un número',
      })
      .min(1, { message: 'El campo numerodocumento es obligatorio' }),
    email: z
      .string({ required_error: 'El campo email es obligatorio' })
      .email({ message: 'El campo email debe ser un correo válido' })
      .min(1, { message: 'El campo email es obligatorio' }),
    fecha: z
      .string({ required_error: 'El campo fecha es obligatorio' })
      .regex(/^\d{2}\/\d{2}\/\d{4}$/, { message: 'El campo de fecha no tiene el formato correcto DD/MM/YYYY' }),
    ubicacion: z
      .number({
        required_error: 'El campo ubicacion es obligatorio',
        invalid_type_error: 'El campo ubicacion debe ser un número',
      })
      .min(1, { message: 'El campo ubicacion es obligatorio' }),
    tipofactura: z
      .number({
        required_error: 'El campo tipofactura es obligatorio',
        invalid_type_error: 'El campo tipofactura debe ser un número',
      })
      .min(1, { message: 'El campo tipofactura es obligatorio' }),
    mediospago: z
      .number({
        required_error: 'El campo mediospago es obligatorio',
        invalid_type_error: 'El campo mediospago debe ser un número',
      })
      .min(1, { message: 'El campo mediospago es obligatorio' }),
    numerodelineas: z
      .number({
        required_error: 'El campo numerodelineas es obligatorio',
        invalid_type_error: 'El campo numerodelineas debe ser un número',
      })
      .min(1, { message: 'El campo numerodelineas es obligatorio' }),
    detalle: z
      .array(detalleSchema, {
        required_error: 'El campo detalle es obligatorio',
        invalid_type_error: 'El campo detalle debe ser un arreglo',
      })
      .nonempty({ message: 'El campo detalle debe contener al menos un artículo' }),
  }),
});
