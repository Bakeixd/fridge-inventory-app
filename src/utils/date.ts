const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const DAY_MS = 86_400_000;

export function parseDateOnly(value: string): { year: number; month: number; day: number } | null {
  const match = DATE_RE.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utc = new Date(Date.UTC(year, month - 1, day));
  if (utc.getUTCFullYear() !== year || utc.getUTCMonth() !== month - 1 || utc.getUTCDate() !== day) return null;
  return { year, month, day };
}

export function isValidDateOnly(value: string): boolean { return parseDateOnly(value) !== null }

export function toDateOnly(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(value: string, days: number): string {
  const parsed = parseDateOnly(value);
  if (!parsed) throw new Error('올바르지 않은 날짜입니다.');
  const result = new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day + days));
  return `${result.getUTCFullYear()}-${String(result.getUTCMonth() + 1).padStart(2, '0')}-${String(result.getUTCDate()).padStart(2, '0')}`;
}

function utcDay(value: string): number {
  const parsed = parseDateOnly(value);
  if (!parsed) throw new Error('올바르지 않은 날짜입니다.');
  return Date.UTC(parsed.year, parsed.month - 1, parsed.day) / DAY_MS;
}

export function daysUntil(expiration: string, today = toDateOnly(new Date())): number {
  return utcDay(expiration) - utcDay(today);
}

export function ddayText(expiration: string | null, today?: string): string {
  if (!expiration) return '기한 미입력';
  const days = daysUntil(expiration, today);
  if (days === 0) return 'D-DAY';
  return days > 0 ? `D-${days}` : `D+${Math.abs(days)}`;
}

export type ExpirationLevel = 'free' | 'urgent' | 'today' | 'expired' | 'none';
export function expirationLevel(expiration: string | null, today?: string): ExpirationLevel {
  if (!expiration) return 'none';
  const days = daysUntil(expiration, today);
  if (days < 0) return 'expired';
  if (days === 0) return 'today';
  if (days <= 3) return 'urgent';
  return 'free';
}

export function expirationStatusText(expiration: string | null, today?: string): string {
  if (!expiration) return '기한 미입력';
  const days = daysUntil(expiration, today);
  if (days < 0) return `${Math.abs(days)}일 지남`;
  if (days === 0) return '오늘까지';
  return `D-${days}`;
}
