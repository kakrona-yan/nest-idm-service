import { isValid, parse } from 'date-fns';

type Operator = 'eq' | 'cn' | 'bw';

export interface SearchClause {
  field: string;
  op: Operator;
  value: string;
}

export interface SearchCriteria {
  clauses: SearchClause[];
  q?: string;
}

/**
 * Parse "search" query like:
 * name__cn:dara;created_at__bw:01-Sep-2025,10-Sep-2025
 * q__cn:dara
 */
export function parseSearch(search?: string): SearchCriteria | null {
  if (!search) return null;
  const clauses: SearchClause[] = [];
  let q: string | undefined;

  const parts = search.split(';').map((p) => p.trim()).filter(Boolean);
  for (const part of parts) {
    const [lhs, rhs] = part.split(':', 2);
    if (!lhs || rhs === undefined) continue;
    const [field, op] = lhs.split('__', 2) as [string, Operator];
    if (field === 'q') {
      q = rhs;
    } else {
      clauses.push({ field, op, value: rhs });
    }
  }
  return { clauses, q };
}

/**
 * Convert parsed criteria to Prisma where clause for User.
 * Supports:
 *  - eq: equality
 *  - cn: contains (case-insensitive)
 *  - bw: between for date fields (comma-separated range)
 *  Field mapping handles snake_case -> camelCase (e.g., created_at -> createdAt)
 */
export function toPrismaWhere(criteria: SearchCriteria, qKeys: string[] = []) {
  const and: any[] = [];

  for (const c of criteria.clauses) {
    const field = snakeToCamel(c.field);
    if (c.op === 'eq') {
      and.push({ [field]: c.value });
    } else if (c.op === 'cn') {
      and.push({ [field]: { contains: c.value, mode: 'insensitive' } });
    } else if (c.op === 'bw') {
      const [start, end] = c.value.split(',', 2).map((s) => s.trim());
      const fmt = 'dd-MMM-yyyy';
      const sDate = tryParseDate(start);
      const eDate = tryParseDate(end);
      const range: any = {};
      if (sDate) range.gte = sDate;
      if (eDate) range.lte = eDate;
      and.push({ [field]: range });
    }
  }

  if (criteria.q && qKeys.length > 0) {
    const or = qKeys.map((k) => ({
      [k]: { contains: criteria.q, mode: 'insensitive' },
    }));
    and.push({ OR: or });
  }

  return and.length ? { AND: and } : {};
}

function snakeToCamel(s: string) {
  return s.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
}

function tryParseDate(input?: string) {
  if (!input) return null;
  const parts = input.split(/[ ,T]/)[0];
  const date = parse(parts, 'dd-MMM-yyyy', new Date());
  return isValid(date) ? date : null;
}
