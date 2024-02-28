import { ZodError } from 'zod';

import { STATUS_CODES } from '../constants/errors.constant';
import { WinstonHelper } from '../helpers';

export const exceptionHandler = (error, req, res, next) => {
  if (error instanceof ZodError) {
    const errors = error.issues.map((issue) => issue.message);

    WinstonHelper.logger().log({ level: 'error', message: errors.join(', ') });

    return res.status(STATUS_CODES.BAD_REQUEST).json({
      error: errors.length === 1 ? errors.join('') : errors,
    });
  }

  WinstonHelper.logger().log({ level: 'error', message: error.message });

  return res.status(STATUS_CODES.INTERNAL_SERVER).json({
    error: 'Algo salió mal, inténtalo de nuevo más tarde',
  });
};
