import { Router } from 'express';

import { PaymentController } from '../controllers';
import { validateRequest } from '../middlewares';
import { createPaymentSchema } from '../schemas';
import { PaymentService } from '../services';

export class PaymentRoutes {
  static get routes() {
    const router = Router();

    const paymentService = new PaymentService();
    const paymentController = new PaymentController(paymentService);

    router.post('/', validateRequest(createPaymentSchema), paymentController.createPayment);

    return router;
  }
}
