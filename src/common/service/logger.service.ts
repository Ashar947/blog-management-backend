import { Injectable, LoggerService, ConsoleLogger } from '@nestjs/common';
import { createLogger, format, Logger } from 'winston';
import * as fs from 'fs';
import * as path from 'path';
import DailyRotateFile from 'winston-daily-rotate-file';

@Injectable()
export class MyLoggerService extends ConsoleLogger implements LoggerService {
  private readonly winstonLogger: Logger;

  constructor() {
    super();
    const log_directory = path.join(process.cwd(), 'logs');
    if (!fs.existsSync(log_directory)) {
      fs.mkdirSync(log_directory, { recursive: true });
    }

    this.winstonLogger = createLogger({
      format: format.combine(
        format.timestamp({
          format: 'YYYY-MM-DD HH:mm:ss',
        }),
        format.printf(
          ({
            level,
            message,
            timestamp,
            context,
          }: {
            level: string;
            message: string;
            timestamp: string;
            context: string;
          }) => {
            return `${timestamp} [${context}] ${level}: ${message}`;
          },
        ),
      ),
      transports: [
        new DailyRotateFile({
          datePattern: 'YYYY-MM-DD',
          dirname: path.join(log_directory, 'combined'),
          filename: `%DATE%.log`,
          maxFiles: 60,
          json: false,
          zippedArchive: true,
        }),
        new DailyRotateFile({
          level: 'error',
          datePattern: 'YYYY-MM-DD',
          dirname: path.join(log_directory, 'error'),
          filename: `%DATE%.log`,
          maxFiles: 60,
          handleExceptions: true,
          json: false,
          zippedArchive: true,
        }),
      ],
    });
  }

  log(message: string, context?: string) {
    super.log(message, context);
    this.winstonLogger.info(message, { context });
  }

  error(message: string, trace?: string, context?: string) {
    super.error(message, trace, context);
    this.winstonLogger.error(`${message}`, {
      context,
    });
  }

  warn(message: string, context?: string) {
    super.warn(message, context);
    this.winstonLogger.warn(message, { context });
  }
}
