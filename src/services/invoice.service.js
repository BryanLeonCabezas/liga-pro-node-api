import axios from 'axios';

import { envs } from '../config/envs.config';
import { CustomError } from '../errors/custom.error';
import { OAuthHelper } from '../helpers';

export class InvoiceService {
  constructor() {}

  async createInvoice(createInvoiceDto) {
    const request = {
      url: `${envs.NETSUITE_BASE_URL}&script=174`,
      method: 'PUT',
      body: createInvoiceDto,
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
