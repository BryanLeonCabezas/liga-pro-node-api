import path from 'path';

import { format, createLogger, transports } from 'winston';

export class WinstonHelper {
  static logger() {
    return createLogger({
      level: 'info',
      format: format.combine(format.timestamp({ format: 'DD/MM/YYYY HH:mm:ss' }), format.splat(), format.json()),
      transports: [
        new transports.Console(),
        new transports.File({ filename: path.join(__dirname, '../../', '/logs/errors.log'), level: 'error' }),
      ],
    });
  }
}
