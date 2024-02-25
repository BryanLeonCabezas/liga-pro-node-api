import axios from 'axios';

import { envs } from '../config/envs.config';
import { CustomError } from '../errors/custom.error';
import { OAuthHelper } from '../helpers';

export class PaymentService {
  constructor() {}

  async createPayment(createPaymentDto) {
    const request = {
      url: `${envs.NETSUITE_BASE_URL}&script=175`,
      method: 'PUT',
      body: createPaymentDto,
    };

    const authHeader = OAuthHelper.getAuthHeaderForRequest(request);

    const { data } = await axios.put(request.url, request.body, {
      headers: authHeader,
    });

    const { code, message } = data;

    if (code === '003') {
      throw CustomError.badRequest(message);
    }

    return {
      status: true,
      data,
    };
  }
}
