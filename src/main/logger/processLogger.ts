import { ChildProcess } from 'child_process';
import { Logger } from 'winston';

const PROCESS_LOG_PREFIX = 'log#';

interface ProcessLogger {
  type?: string;
  [key: string] : any;
}

interface LoggerType {
  debug: (...args: any) => void;
  info: (...args: any) => void;
  warn: (...args: any) => void;
  error: (...args: any) => void;
}

export function processLogger(process: ChildProcess, logger: Logger) {
  process.on('message', (data: ProcessLogger) => {
    // 判断Process Logger标识
    if (data?.type?.startsWith(PROCESS_LOG_PREFIX)) {
      const logType = data.type.replace(PROCESS_LOG_PREFIX, '') as keyof LoggerType;
      logger[logType](...data.data as [string, unknown]);
    }
  });
}

export function getProcessLogger(process: NodeJS.Process): LoggerType {
  function sender(type: keyof LoggerType, ...args: any) {
    process.send?.({ type: `${PROCESS_LOG_PREFIX}${type}`, data: args });
  }
  return {
    debug(...args: any) {
      sender('debug', ...args);
    },
    info(...args: any) {
      sender('info', ...args);
    },
    warn(...args: any) {
      sender('warn', ...args);
    },
    error(...args: any) {
      sender('error', ...args);
    },
  };
}
