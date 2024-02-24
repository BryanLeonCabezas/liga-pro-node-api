import { STATUS_CODES } from '../constants/errors.constant.js';

export class PaymentController {
  constructor(paymentService) {
    this.paymentService = paymentService;
  }

  createPayment = (req, res, next) => {
    this.paymentService
      .createPayment(req.body)
      .then((paymentResponse) => res.status(STATUS_CODES.CREATED).json(paymentResponse))
      .catch((error) => next(error));
  };
}
