import { Router } from 'express';

import { ClientController } from '../controllers';
import { validateRequest } from '../middlewares';
import { createClienSchema } from '../schemas';
import { ClientService } from '../services';

export class ClientRoutes {
  static get routes() {
    const router = Router();

    const clientService = new ClientService();
    const clientController = new ClientController(clientService);

    router.post('/', validateRequest(createClienSchema), clientController.createClient);

    return router;
  }
}
