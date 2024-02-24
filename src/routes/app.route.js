import { Router } from 'express';

import { ClientRoutes } from './client.route.js';
import { InvoiceRoutes } from './invoice.route.js';

export class AppRoutes {
  static get routes() {
    const router = Router();

    router.use('/api/clients', ClientRoutes.routes);
    router.use('/api/invoices', InvoiceRoutes.routes);

    return router;
  }
}
