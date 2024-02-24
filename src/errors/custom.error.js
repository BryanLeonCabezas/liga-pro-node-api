import { STATUS_CODES } from '../constants/errors.constant.js';

export class CustomError extends Error {
  constructor(statusCode, message, name) {
    super(message);
    this.statusCode = statusCode;
    this.name = name;
  }

  static badRequest(message) {
    return new CustomError(STATUS_CODES.BAD_REQUEST, message, 'Bad Request');
  }

  static unauthorized(message) {
    return new CustomError(STATUS_CODES.UNAUTHORIZED, message, 'Unauthorized');
  }

  static forbidden(message) {
    return new CustomError(STATUS_CODES.FORBIDDEM, message, 'Forbidden');
  }

  static notFound(message) {
    return new CustomError(STATUS_CODES.NOT_FOUND, message, 'Not Found');
  }

  static conflict(message) {
    return new CustomError(STATUS_CODES.CONFLICT, message, 'Conflict');
  }

  static internalServer(message) {
    return new CustomError(STATUS_CODES.INTERNAL_SERVER, message, 'Internal Server');
  }
}
