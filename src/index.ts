import * as dotenv from 'dotenv';
dotenv.config();

export function add(a: number, b: number): number {
  return a + b;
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
  const precision = options.precision ?? Number(process.env.APP_PRECISION ?? 2);
  const prefix = options.prefix ?? '';
  const suffix = options.suffix ?? '';
  return prefix + value.toFixed(precision) + suffix;
}
