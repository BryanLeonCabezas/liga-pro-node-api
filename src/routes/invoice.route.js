import { Router } from 'express';

import { InvoiceController } from '../controllers/index.js';
import { InvoiceService } from '../services/index.js';

export class InvoiceRoutes {
  static get routes() {
    const router = Router();

    const invoiceService = new InvoiceService();
    const invoiceController = new InvoiceController(invoiceService);

    router.post('/', invoiceController.createInvoice);

    return router;
  }
}
