import crypto from 'crypto';

export interface CompareResults<T> {
  onlyInA: T[];
  onlyInB: T[];
  identical: boolean;
}

function hashRecord(record: Record<string, any>): string {
  const normalized = normalizeObject(record);

  return crypto.createHash('sha256').update(normalized).digest('hex');
}

function normalizeObject(obj: Record<string, any>): string {
  if (obj === null || obj === undefined) return '';
  if (typeof obj !== 'object') return String(obj);

  const sortedKeys = Object.keys(obj).sort();
  const entries = sortedKeys.map(k => `${k}:${normalizeObject(obj[k])}`);

  return `{${entries.join(',')}}`;
}


export function compareResults<T extends Record<string, any>>(a: any[], b: any[]): CompareResults<T> {
  const hashA = new Map(a.map(item => [hashRecord(item), item]));
  const hashB = new Map(b.map(item => [hashRecord(item), item]));

  const onlyInA: T[] = [];
  const onlyInB: T[] = [];

  for (const [hash, record] of hashA) {
    if (!hashB.has(hash)) onlyInA.push(record);
  }

  for (const [hash, record] of hashB) {
    if (!hashA.has(hash)) onlyInB.push(record);
  }

  return {
    onlyInA,
    onlyInB,
    identical: onlyInA.length === 0 && onlyInB.length === 0
  };
}
