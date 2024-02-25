import { format, createLogger, transports } from 'winston';

const { combine, timestamp, label, printf } = format;

const LABEL = 'LigaPro_Logger';

const FORMAT = printf(({ level, message, label, timestamp }) => {
  return `${timestamp} [${label}] ${level}: ${message}`;
});

export class WinstonHelper {
  static logger() {
    return createLogger({
      level: 'debug',
      format: combine(label({ label: LABEL }), timestamp(), FORMAT),
      transports: [new transports.Console(), new transports.File({ filename: 'errors.log', level: 'error' })],
    });
  }
}
