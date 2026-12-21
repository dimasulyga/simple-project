import { config } from './config';

export function add(values: number[]): number {
  let sum = 0;
  for (const v of values) {
    sum += v;
  }
  return sum;
}

export function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export type NumberFormatOptions = {
  precision?: number;
  prefix?: string;
  suffix?: string;
};

export function formatNumber(value: number, options: NumberFormatOptions = {}): string {
  const precision = options.precision ?? config.APP_PRECISION;
  const prefix = options.prefix ?? '';
  const suffix = options.suffix ?? '';
  return prefix + value.toFixed(precision) + suffix;
}

export interface User {
  id: number;
  name: string;
  role: 'admin' | 'user';
  city: string;
}

export function groupBy<T, K extends keyof T>(items: T[], key: K): Record<string, T[]> {
  const result: Record<string, T[]> = {};
  for (const item of items) {
    const groupKey = String(item[key]);
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
  }
  return result;
}

export type LogLevel = 'silent' | 'info' | 'debug';

export class Logger {
  private level: LogLevel;

  constructor(level: LogLevel = 'info') {
    this.level = level;
  }

  info(message: string): void {
    if (this.level === 'info' || this.level === 'debug') {
      console.log(`[INFO] ${message}`);
    }
  }

  debug(message: string): void {
    if (this.level === 'debug') {
      console.log(`[DEBUG] ${message}`);
    }
  }
}

export { config };
