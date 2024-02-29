import { STATUS_CODES } from '../constants/errors.constant';
import { CustomError } from '../errors/custom.error';
import { WinstonHelper } from '../helpers';

export class ClientController {
  constructor(clientService) {
    this.clientService = clientService;
  }

  #handleError = (error, res) => {
    if (error instanceof CustomError) {
      const { statusCode, message } = error;

      WinstonHelper.logger().log({ level: 'error', message });

      return res.status(statusCode).json({ customer_id: -1, error: message });
    }

    WinstonHelper.logger().log({ level: 'error', message: error.message });

    return res.status(STATUS_CODES.INTERNAL_SERVER).json({ error: 'Algo salió mal, inténtalo de nuevo más tarde' });
  };

  createClient = (req, res) => {
    this.clientService
      .createClient(req.body)
      .then((clientResponse) => res.status(STATUS_CODES.CREATED).json(clientResponse))
      .catch((error) => this.#handleError(error, res));
  };
}
