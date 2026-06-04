import { createLogger, format, transports } from "winston";
import DailyRotateFile from "winston-daily-rotate-file";
import { EAPP_ENV } from "../types/types";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";

dotenv.config();

const { printf, combine, json, colorize, timestamp } = format;

const currentEnvironment = process.env.APP_ENV || EAPP_ENV.DEVELOPMENT;
const logDir = path.join(__dirname, '../../logs');

if (currentEnvironment === EAPP_ENV.PRODUCTION && !fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
};

const loggerFormat = printf(({ timestamp, level, message}) => {
    return `${timestamp} [ ${level} ] : ${message}`;
});

const logger = createLogger({
    level: currentEnvironment === EAPP_ENV.DEVELOPMENT ? "debug" : "info",
    format: combine(timestamp(), currentEnvironment === EAPP_ENV.DEVELOPMENT ? combine(colorize(), loggerFormat) : json()),
    transports: [ new transports.Console() ] 
});

if(currentEnvironment === EAPP_ENV.PRODUCTION) {
    logger.add(new DailyRotateFile({
        filename: path.join(logDir, 'combined-%DATE%.log'),
        datePattern: "YYYY-MM-DD",
        maxFiles: "14d",
        format: combine(
            timestamp(),
            colorize(),
            loggerFormat
        ),
    }));

    logger.add(new DailyRotateFile({
        level: "error",
        filename: path.join(logDir, 'errors-%DATE%.log'),
        datePattern: "YYYY-MM-DD",
        maxFiles: "14d",
        format: combine(
            timestamp(),
            colorize(),
            loggerFormat
        ),
    }));
};

export default logger;