import { Router } from 'express';

import { ClientController } from '../controllers/index.js';
import { validateRequest } from '../middlewares/index.js';
import { createClienSchema } from '../schemas/index.js';
import { ClientService } from '../services/index.js';

export class ClientRoutes {
  static get routes() {
    const router = Router();

    const clientService = new ClientService();
    const clientController = new ClientController(clientService);

    router.post('/', validateRequest(createClienSchema), clientController.createClient);

    return router;
  }
}
