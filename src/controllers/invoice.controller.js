import { STATUS_CODES } from '../constants/errors.constant.js';

export class InvoiceController {
  constructor(invoiceService) {
    this.invoiceService = invoiceService;
  }

  createInvoice = (req, res, next) => {
    this.invoiceService
      .createInvoice(req.body)
      .then((invoiceResponse) => res.status(STATUS_CODES.CREATED).json(invoiceResponse))
      .catch((error) => next(error));
  };
}
