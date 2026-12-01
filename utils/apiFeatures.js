import {
  and,
  asc,
  desc,
  eq,
  gt,
  gte,
  ilike,
  inArray,
  isNotNull,
  isNull,
  lt,
  lte,
  ne,
  notInArray,
  or,
} from 'drizzle-orm';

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

  // Maps whitelisted query params to Drizzle comparison operators.
  // Supported operators: eq, ne, gt, gte, lt, lte, in, notIn,
  // isNull, isNotNull, and the category-specific parentCategory operator.
  filter(operators = {}) {
    Object.entries(operators).forEach(([field, config]) => {
      const filterConfig =
        typeof config === 'string' ? { op: config, param: field } : config;
      const param = filterConfig?.param ?? field;
      const op = filterConfig?.op ?? 'eq';
      const rawVal = this.query[param];

      if (rawVal === undefined || rawVal === null) return;

      const strVal = String(rawVal).trim();
      if (strVal === '' || strVal.toLowerCase() === 'all') return;

      const col = this.columns[field];
      if (!col) return;

      if (op === 'parentCategory') {
        const parentFilter = strVal.toLowerCase();

        if (parentFilter === '0') {
          this.state.conditions.push(isNotNull(col));
        }
        if (parentFilter === '1') {
          this.state.conditions.push(isNull(col));
        }
        return;
      }

      if (op === 'isNull') {
        this.state.conditions.push(isNull(col));
        return;
      }

      if (op === 'isNotNull') {
        this.state.conditions.push(isNotNull(col));
        return;
      }

      const values = String(rawVal)
        .split(',')
        .map((value) => value.trim())
        .filter(Boolean)
        .map((value) => this.#parseFilterValue(value, filterConfig));

      if (values.length === 0) return;

      const val = values[0];

      if (op === 'eq') {
        this.state.conditions.push(
          val === null ? isNull(col) : eq(col, val),
        );
      }
      if (op === 'ne') {
        this.state.conditions.push(
          val === null ? isNotNull(col) : ne(col, val),
        );
      }
      if (op === 'gt') this.state.conditions.push(gt(col, val));
      if (op === 'gte') this.state.conditions.push(gte(col, val));
      if (op === 'lt') this.state.conditions.push(lt(col, val));
      if (op === 'lte') this.state.conditions.push(lte(col, val));
      if (op === 'in') this.state.conditions.push(inArray(col, values));
      if (op === 'notIn') {
        this.state.conditions.push(notInArray(col, values));
      }
    });
    return this;
  }

  #parseFilterValue(value, config = {}) {
    if (config.type === 'string') return value;
    if (config.type === 'number') {
      const numberValue = Number(value);
      return Number.isNaN(numberValue) ? value : numberValue;
    }
    if (config.type === 'boolean') {
      if (value.toLowerCase() === 'true') return true;
      if (value.toLowerCase() === 'false') return false;
      return value;
    }
    if (value.toLowerCase() === 'null') return null;
    if (value.toLowerCase() === 'true') return true;
    if (value.toLowerCase() === 'false') return false;

    const numberValue = Number(value);
    return Number.isNaN(numberValue) ? value : numberValue;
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
    const fallback = sortable.id;
    let orderByClause = fallback ? asc(fallback) : undefined;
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
