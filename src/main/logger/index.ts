import { app } from 'electron';
import { createLogger, format, transports } from 'winston';
import type { Logger } from 'winston';
import 'winston-daily-rotate-file';

import path from 'path';
import store from "@/main/store";

function getUserId() {
  return store.get('userId');
}

interface LoggerOptions {
  name: string;
  filename?: string;
  symlinkName?: string;
  logPath?: string;
}

const {
  combine,
  timestamp,
  label,
  splat,
  simple,
  printf,
} = format;

const IS_CONSOLE = true;

function createLoggerInstance(options:LoggerOptions) {
  const isDev = process.env.NODE_ENV === 'development';

  const transportList = [];

  const {
    name,
    filename,
    logPath,
    symlinkName
  } = options;
  const logDirPath = logPath || path.join(isDev ? process.cwd() : app.getPath('userData'), 'logs');

  const dailyRotate = new transports.DailyRotateFile({
    dirname: path.join(logDirPath, name),
    filename: `${filename || name}_%DATE%.log`,
    maxSize: '30m',
    maxFiles: 7,
    createSymlink: true,
    symlinkName: `${symlinkName || name}.log`,
  });

  transportList.push(dailyRotate);

  if (IS_CONSOLE && isDev) {
    transportList.push(new transports.Console());
  }


  const instance: Logger = createLogger({
    format: combine(
      label({
        label: name,
      }),
      timestamp({
        format: 'YYYY-MM-DD HH:mm:ss',
      }),
      splat(),
      simple(),
      printf(({
        level,
        timestamp: times,
        message,
        label: labelName,
      }) => [times, level.toUpperCase(), `[${labelName}]`, `userId-${getUserId()}`, message].join('-')),
    ),
    transports: transportList,
  });

  return instance;
}

export const mainLogger = createLoggerInstance({
  name: 'main',
});

export const messageLogger = createLoggerInstance({
  name: 'message',
});

export const dbLogger = createLoggerInstance({
  name: 'database',
});

export const updateLogger = createLoggerInstance({
  name: 'update',
});

export const requestLogger = createLoggerInstance({
  name: 'request',
});
