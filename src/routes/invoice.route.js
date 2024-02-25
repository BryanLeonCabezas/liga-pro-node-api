import { Router } from 'express';

import { InvoiceController } from '../controllers';
import { validateRequest } from '../middlewares';
import { createInvoiceSchema } from '../schemas';
import { InvoiceService } from '../services';

export class InvoiceRoutes {
  static get routes() {
    const router = Router();

    const invoiceService = new InvoiceService();
    const invoiceController = new InvoiceController(invoiceService);

    router.post('/', validateRequest(createInvoiceSchema), invoiceController.createInvoice);

    return router;
  }
}
