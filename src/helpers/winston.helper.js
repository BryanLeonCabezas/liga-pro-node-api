import path from 'path';

import { format, createLogger, transports } from 'winston';

const FOLDER_NAME = 'logs';
const ERROR_FOLDER_PATH = path.join(__dirname, '../../', `${FOLDER_NAME}/error.log`);
const COMBINED_FOLDER_PATH = path.join(__dirname, '../../', `${FOLDER_NAME}/combined.log`);

export class WinstonHelper {
  static logger() {
    return createLogger({
      level: 'info',
      format: format.combine(
        format.splat(),
        format.timestamp({ format: 'DD/MM/YYYY HH:mm:ss' }),
        format.printf(({ level, message, timestamp }) => `${timestamp} [${level.toUpperCase()}]: ${message}`),
      ),
      transports: [
        new transports.Console(),
        new transports.File({ filename: ERROR_FOLDER_PATH, level: 'error' }),
        new transports.File({ filename: COMBINED_FOLDER_PATH }),
      ],
    });
  }
}
