import path from 'path';

import { format, createLogger, transports } from 'winston';

const { combine, timestamp, label, printf } = format;

const LABEL = 'LigaPro_Logger';

const customFormat = printf(({ level, message, label, timestamp }) => {
  return `${timestamp} [${label}] ${level}: ${message}`;
});

export const logger = createLogger({
  level: 'debug',
  format: combine(label({ label: LABEL }), timestamp(), customFormat),
  transports: [new transports.Console(), new transports.File({ filename: 'errors.log', level: 'error' })],
});
