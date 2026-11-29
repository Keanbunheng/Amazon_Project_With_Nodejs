import { and, asc, desc, eq, gte, ilike, lte, or } from 'drizzle-orm';

export default class APIFeatures {
  constructor(query = {}, columns = {}) {
    this.query = query;
    this.columns = columns;

    this.state = {
      conditions: [],
      orderBy: undefined,
      limit: undefined,
      offset: undefined,
      page: 1,
      includeInactive: false,
    };
  }

  // Filters active rows unless ?includeInactive=true
  activeOnly(activeCol = this.columns.isActive) {
    const includeInactive = this.query.includeInactive === 'true';
    this.state.includeInactive = includeInactive;

    if (!includeInactive && activeCol) {
      this.state.conditions.push(eq(activeCol, true));
    }
    return this;
  }

  // Maps query params to Drizzle comparison operators: eq, gte, lte
  filter(operators = {}) {
    Object.entries(operators).forEach(([param, op]) => {
      const rawVal = this.query[param];
      if (rawVal === undefined || rawVal === null) return;

      const strVal = String(rawVal).trim();
      if (strVal === '') return;

      const col = this.columns[param];
      if (!col) return;

      const numVal = Number(strVal);
      const val = Number.isNaN(numVal) ? strVal : numVal;

      if (op === 'eq') this.state.conditions.push(eq(col, val));
      if (op === 'gte') this.state.conditions.push(gte(col, val));
      if (op === 'lte') this.state.conditions.push(lte(col, val));
    });
    return this;
  }

  // Case-insensitive search across specified columns (e.g. ?search=keyboard)
  search(searchCols = [], paramName = 'search') {
    const raw = this.query[paramName];
    if (typeof raw === 'string' && raw.trim() !== '' && searchCols.length > 0) {
      const pattern = `%${raw.trim()}%`;
      this.state.conditions.push(
        or(...searchCols.map((col) => ilike(col, pattern))),
      );
    }
    return this;
  }

  // Supports ?sort=-1 / ?sort=1 (using `default` col) or ?sort=-price / ?sort=price
  sort(sortable = {}) {
    const fallback = sortable.default ?? this.columns.id;
    let orderByClause = fallback ? desc(fallback) : undefined;

    if (typeof this.query.sort === 'string' && this.query.sort.trim() !== '') {
      const sortVal = this.query.sort.trim();

      if (sortVal === '-1' && fallback) {
        orderByClause = desc(fallback);
      } else if (sortVal === '1' && fallback) {
        orderByClause = asc(fallback);
      } else {
        const isDesc = sortVal.startsWith('-');
        const fieldName = isDesc ? sortVal.slice(1) : sortVal;
        const targetCol = sortable[fieldName];
        if (targetCol) {
          orderByClause = isDesc ? desc(targetCol) : asc(targetCol);
        }
      }
    }

    this.state.orderBy = orderByClause;
    return this;
  }

  // Computes page, limit, and offset (e.g. ?page=1&limit=20)
  paginate({ defaultLimit = 20, maxLimit = 100 } = {}) {
    const page = Math.max(1, Number(this.query.page) || 1);
    const limit = Math.min(
      maxLimit,
      Math.max(1, Number(this.query.limit) || defaultLimit),
    );
    const offset = (page - 1) * limit;

    this.state.page = page;
    this.state.limit = limit;
    this.state.offset = offset;
    return this;
  }

  // Returns a single complete query & pagination object
  build() {
    return {
      whereClause:
        this.state.conditions.length > 0
          ? and(...this.state.conditions)
          : undefined,
      orderByClause: this.state.orderBy,
      limit: this.state.limit,
      offset: this.state.offset,
      page: this.state.page,
    };
  }
}
