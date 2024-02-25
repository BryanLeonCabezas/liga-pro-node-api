import { ZodError } from 'zod';

import { STATUS_CODES } from '../constants/errors.constant';
import { CustomError } from '../errors/custom.error';
import { WinstonHelper } from '../helpers';

export const exceptionHandler = (error, req, res, next) => {
  if (error instanceof CustomError) {
    const { message, statusCode } = error;

    WinstonHelper.logger().log({ level: 'error', message });

    return res.status(statusCode).json({
      status: false,
      message,
    });
  }

  if (error instanceof ZodError) {
    const errors = error.issues.map((issue) => issue.message);

    WinstonHelper.logger().log({ level: 'error', message: errors.join(', ') });

    return res.status(STATUS_CODES.BAD_REQUEST).json({
      status: false,
      message: errors.length === 1 ? errors.join('') : errors,
    });
  }

  WinstonHelper.logger().log({ level: 'error', message: error.message });

  return res.status(STATUS_CODES.INTERNAL_SERVER).json({
    status: false,
    message: 'Algo salió mal, inténtalo de nuevo más tarde',
  });
};
