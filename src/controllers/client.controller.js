import { STATUS_CODES } from '../constants/errors.constant.js';

export class ClientController {
  constructor(clientService) {
    this.clientService = clientService;
  }

  createClient = (req, res, next) => {
    this.clientService
      .createClient(req.body)
      .then((clientResponse) => res.status(STATUS_CODES.CREATED).json(clientResponse))
      .catch((error) => next(error));
  };
}
