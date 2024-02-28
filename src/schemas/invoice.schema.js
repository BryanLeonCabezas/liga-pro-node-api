import z from 'zod';

const detalleSchema = z.object({
  item: z
    .number({
      required_error: 'El campo item del detalle es obligatorio',
      invalid_type_error: 'El campo item del detalle debe ser un número',
    })
    .int({ message: 'El campo item debe ser un entero' }),
  quantity: z
    .number({
      required_error: 'El campo quantity del detalle es obligatorio',
      invalid_type_error: 'El campo quantity del detalle debe ser un número',
    })
    .int({ message: 'El campo quantity debe ser un entero' }),
  rate: z.number({
    required_error: 'El campo rate del detalle es obligatorio',
    invalid_type_error: 'El campo rate del detalle debe ser un número',
  }),
  amount: z.number({
    required_error: 'El campo amount del detalle es obligatorio',
    invalid_type_error: 'El campo amount del detalle debe ser un número',
  }),
});

export const createInvoiceSchema = z.object({
  body: z.object({
    clienteid: z
      .number({
        required_error: 'El campo clienteid es obligatorio',
        invalid_type_error: 'El campo clienteid debe ser un número',
      })
      .int({ message: 'El campo clienteid debe ser un entero' }),
    numerodocumento: z
      .number({
        required_error: 'El campo numerodocumento es obligatorio',
        invalid_type_error: 'El campo numerodocumento debe ser un número',
      })
      .int({ message: 'El campo numerodocumento debe ser un entero' }),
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
      .int({ message: 'El campo ubicacion debe ser un entero' }),
    tipofactura: z
      .number({
        required_error: 'El campo tipofactura es obligatorio',
        invalid_type_error: 'El campo tipofactura debe ser un número',
      })
      .int({ message: 'El campo tipofactura debe ser un entero' }),
    mediospago: z
      .number({
        required_error: 'El campo mediospago es obligatorio',
        invalid_type_error: 'El campo mediospago debe ser un número',
      })
      .int({ message: 'El campo mediospago debe ser un entero' }),
    numerodelineas: z
      .number({
        required_error: 'El campo numerodelineas es obligatorio',
        invalid_type_error: 'El campo numerodelineas debe ser un número',
      })
      .int({ message: 'El campo numerodelineas debe ser un entero' }),
    detalle: z
      .array(detalleSchema, {
        required_error: 'El campo detalle es obligatorio',
        invalid_type_error: 'El campo detalle debe ser un arreglo',
      })
      .nonempty({ message: 'El campo detalle debe contener al menos un artículo' }),
  }),
});
