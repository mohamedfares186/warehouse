import type { NextFunction, Response, Request } from "express";
import { createLogger, format, transports } from "winston";

const { combine, timestamp, json, colorize, printf } = format;

const jsonFormat = combine(timestamp(), json());

export const logger = createLogger({
  format: combine(
    colorize(),
    timestamp(),
    printf(({ timestamp, level, message }) => {
      return `[${timestamp}] ${level}: ${message}`;
    }),
    jsonFormat,
  ),
  transports: [
    new transports.Console({
      level: "debug",
      format: combine(
        colorize(),
        timestamp(),
        printf(({ timestamp, level, message, ...meta }) => {
          const metaString = Object.keys(meta).length
            ? JSON.stringify(meta, null, 2)
            : "";
          return `[${timestamp}] ${level}: ${message} ${metaString}`;
        }),
      ),
    }),
    new transports.File({
      filename: "logs/error.log",
      level: "error",
      maxsize: 5242880,
      maxFiles: 5,
      format: jsonFormat,
    }),
  ],
});

const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();

  logger.info(
    `${req.method} Request ${req.protocol}://${req.host}${req.originalUrl}`,
  );

  res.on("finish", () => {
    const duration = Date.now() - start + "ms";

    const response = {
      duration: duration,
      method: req.method,
      statusCode: res.statusCode,
      originalUrl: req.originalUrl,
      userId: req.user?.userId || null,
    };

    if (res.statusCode >= 500) {
      logger.error("Server Error", response);
    } else {
      logger.info("Response Information", response);
    }
  });
  return next();
};

export default requestLogger;
