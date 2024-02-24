import { Router } from 'express';

import { PaymentController } from '../controllers/index.js';
import { PaymentService } from '../services/index.js';

export class PaymentRoutes {
  static get routes() {
    const router = Router();

    const paymentService = new PaymentService();
    const paymentController = new PaymentController(paymentService);

    router.post('/', paymentController.createPayment);

    return router;
  }
}
