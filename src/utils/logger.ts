export type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

class Logger {
  private format(level: LogLevel, message: string, context?: string): string {
    const timestamp = new Date().toISOString();
    const scope = context ? `[${context}] ` : '';
    return `${timestamp} [${level}] ${scope}${message}`;
  }

  info(message: string, context?: string): void {
    console.log(this.format('INFO', message, context));
  }

  warn(message: string, context?: string): void {
    console.warn(this.format('WARN', message, context));
  }

  error(message: string, context?: string): void {
    console.error(this.format('ERROR', message, context));
  }

  debug(message: string, context?: string): void {
    if (process.env.DEBUG === 'true') {
      console.debug(this.format('DEBUG', message, context));
    }
  }
}

export const logger = new Logger();
