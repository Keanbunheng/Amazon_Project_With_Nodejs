import { db } from '../../database/db.js';
import APIFeatures from '../../utils/apiFeatures.js';
import catchAsync from '../../utils/catchAsync.js';

export const getAllFactory = (
  table,
  {
    resourceName = 'items',
    columns = {},
    filters = {},
    searchCols = [],
    sortable = {},
    defaultLimit = 20,
    maxLimit = 100,
    mapQuery = null,
    activeOnly = false,
  } = {},
) =>
  catchAsync(async (req, res, next) => {
    const queryInput = mapQuery ? mapQuery(req) : req.query;

    const builder = new APIFeatures(queryInput, columns);

    if (activeOnly && typeof builder.activeOnly === 'function') {
      builder.activeOnly();
    }

    builder.filter(filters);

    if (searchCols.length > 0 && typeof builder.search === 'function') {
      builder.search(searchCols);
    }

    const { whereClause, orderByClause, limit, offset, page } = builder
      .sort(sortable)
      .paginate({ defaultLimit, maxLimit })
      .build();

    let query = db.select().from(table).where(whereClause);

    if (orderByClause) {
      query = query.orderBy(orderByClause);
    }
    if (limit !== undefined) {
      query = query.limit(limit);
    }
    if (offset !== undefined) {
      query = query.offset(offset);
    }

    const rows = await query;
    const length = await db.$count(table, whereClause);
    res.status(200).json({
      status: 'success',
      page,
      limit,
      length,
      data: {
        [resourceName]: rows,
      },
    });
  });

export default { getAllFactory };
