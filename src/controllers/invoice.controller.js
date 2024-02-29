import { STATUS_CODES } from '../constants/errors.constant';
import { CustomError } from '../errors/custom.error';
import { WinstonHelper } from '../helpers';

export class InvoiceController {
  constructor(invoiceService) {
    this.invoiceService = invoiceService;
  }

  #handleError = (error, res) => {
    if (error instanceof CustomError) {
      const { statusCode, message } = error;

      WinstonHelper.logger().log({ level: 'error', message });

      return res.status(statusCode).json({
        code: -1,
        message: 'Transacción fallida',
        error: message,
      });
    }

    WinstonHelper.logger().log({ level: 'error', message: error.message });

    return res.status(STATUS_CODES.INTERNAL_SERVER).json({ error: 'Algo salió mal, inténtalo de nuevo más tarde' });
  };

  createInvoice = (req, res) => {
    this.invoiceService
      .createInvoice(req.body)
      .then((invoiceResponse) => res.status(STATUS_CODES.CREATED).json(invoiceResponse))
      .catch((error) => this.#handleError(error, res));
  };
}
