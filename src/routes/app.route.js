import { Router } from 'express';

import { ClientRoutes } from './client.route.js';

export class AppRoutes {
  static get routes() {
    const router = Router();

    router.use('/api/clients', ClientRoutes.routes);

    return router;
  }
}
