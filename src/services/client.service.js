import axios from 'axios';

import { envs } from '../config/envs.config';
import { CustomError } from '../errors/custom.error';
import { OAuthHelper } from '../helpers';

export class ClientService {
  constructor() {}

  async createClient(createClientDto) {
    const request = {
      url: `${envs.NETSUITE_BASE_URL}&script=173`,
      method: 'PUT',
      body: createClientDto,
    };

    const authHeader = OAuthHelper.getAuthHeaderForRequest(request);

    const { data } = await axios.put(request.url, request.body, {
      headers: authHeader,
    });

    const { code, message, customer_id } = data;

    if (code !== '002') {
      throw CustomError.badRequest(message);
    }

    return {
      customerId: customer_id,
      success: message,
    };
  }
}
