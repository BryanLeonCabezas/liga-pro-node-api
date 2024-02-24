import { Router } from 'express';

import { ClientRoutes } from './client.route.js';
import { InvoiceRoutes } from './invoice.route.js';
import { PaymentRoutes } from './payment.route.js';

export class AppRoutes {
  static get routes() {
    const router = Router();

    router.use('/api/clients', ClientRoutes.routes);
    router.use('/api/invoices', InvoiceRoutes.routes);
    router.use('/api/payments', PaymentRoutes.routes);

    return router;
  }
}
