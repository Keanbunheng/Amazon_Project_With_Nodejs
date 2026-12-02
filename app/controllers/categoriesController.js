import { and, asc, eq, isNull, sql } from 'drizzle-orm';
import { alias } from 'drizzle-orm/gel-core';
import { db } from '../../database/db.js';
import { categories, products } from '../models/index.js';
import catchAsync from '../../utils/catchAsync.js';
import APIFeatures from '../../utils/apiFeatures.js';
import AppError from '../../utils/appError.js';
import { getAllFactory } from './factoryHandler.js';

function makeSlug(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function parsePositiveInt(value) {
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : null;
}
const dataResponse = (res, statusCode, status, data, options = {}) => {
  return res.status(statusCode).json({
    status,
    ...(options.message && { message: options.message }),
    ...(Array.isArray(data) && { results: data.length }),
    data,
  });
};
// GET /api/categories
const getAllCategories = getAllFactory(categories, {
  resourceName: 'categories',
  activeOnly: false,
  columns: {
    id: categories.id,
    name: categories.categoryName,
    slug: categories.slug,
    parentId: categories.parentCategoryId,
    isActive: categories.isActive,
    createdAt: categories.createdAt,
  },
  filters: {
    parentId: 'eq',
    slug: 'eq',
  },
  searchCols: [categories.categoryName, categories.slug],
  sortable: {
    default: categories.createdAt ?? categories.id,
    name: categories.categoryName,
    createdAt: categories.createdAt,
  },
  defaultLimit: 20,
  maxLimit: 100,
});

// GET /api/v1/categories/category-summary
const getCategorySummary = catchAsync(async (req, res, next) => {
  const cat = alias(categories, 'cat');
  const parent = alias(categories, 'parent');
  const child = alias(categories, 'child');

  const parentNameExpr = parent.categoryName;

  const productCountExpr = sql`COALESCE((
  SELECT COUNT(${products.id})::int
  FROM ${products}
  WHERE ${products.categoryId} = ${cat.id}
), 0)`.mapWith(Number);

  const subcategoriesCountExpr = sql`COALESCE((
  SELECT COUNT(${child.id})::int
  FROM ${categories} AS "child"
  WHERE ${child.parentCategoryId} = ${cat.id}
), 0)`.mapWith(Number);

  const columns = {
    id: cat.id,
    parentCategoryId: cat.parentCategoryId,
    parentName: parentNameExpr,
    categoryName: cat.categoryName,
    slug: cat.slug,
    description: cat.description,
    isActive: cat.isActive,
    createdAt: cat.createdAt,
    updatedAt: cat.updatedAt,
    productCount: productCountExpr,
    subcategoriesCount: subcategoriesCountExpr,
  };

  const builder = new APIFeatures(req.query, columns)
    .filter({
      isActive: 'eq',
      parentCategoryId: 'parentCategory',
      parentName: 'eq',
    })
    .search([cat.categoryName, parent.categoryName, cat.description]);

  const { whereClause, orderByClause, limit, offset, page } = builder
    .sort({
      id: cat.id,
      parentName: parentNameExpr,
      categoryName: cat.categoryName,
      createdAt: cat.createdAt,
      updatedAt: cat.updatedAt,
      productCount: productCountExpr,
      subcategoriesCount: subcategoriesCountExpr,
    })
    .paginate({ defaultLimit: 20, maxLimit: 100 })
    .build();

  let query = db
    .select({
      id: cat.id,
      parentCategoryId: cat.parentCategoryId,
      parentName: parentNameExpr,
      categoryName: cat.categoryName,
      slug: cat.slug,
      description: cat.description,
      isActive: cat.isActive,
      createdAt: cat.createdAt,
      updatedAt: cat.updatedAt,
      productCount: productCountExpr,
      subcategoriesCount: subcategoriesCountExpr,
    })
    .from(cat)
    .leftJoin(parent, eq(parent.id, cat.parentCategoryId))
    .where(whereClause)
    .orderBy(orderByClause ?? asc(cat.id));

  if (limit !== undefined) {
    query = query.limit(limit);
  }
  if (offset !== undefined) {
    query = query.offset(offset);
  }

  const rows = await query;

  return dataResponse(res, 200, 'success', rows, {
    message: 'Data retrieved successfully.',
    page,
  });
});

// GET /api/v1/categories/stats
const getCategoryStats = catchAsync(async (req, res, next) => {
  const [stats] = await db
    .select({
      totalCategories: sql`COUNT(*)::int`.mapWith(Number),
      activeCategories: sql`
        COUNT(*) FILTER (WHERE ${categories.isActive} = true)::int
      `.mapWith(Number),
      mainCategories: sql`
        COUNT(*) FILTER (WHERE ${categories.parentCategoryId} IS NULL)::int
      `.mapWith(Number),
      subCategories: sql`
        COUNT(*) FILTER (WHERE ${categories.parentCategoryId} IS NOT NULL)::int
      `.mapWith(Number),
    })
    .from(categories);

  return dataResponse(res, 200, 'success', stats, {
    message: 'Category statistics retrieved successfully.',
  });
});

// GET /api/categories/main
const getMainCategories = catchAsync(
  async function getMainCategories(req, res, next) {
    const includeInactive = req.query.includeInactive === 'true';

    const conditions = [isNull(categories.parentCategoryId)];
    if (!includeInactive) {
      conditions.push(eq(categories.isActive, true));
    }

    const rows = await db.query.categories.findMany({
      where: and(...conditions),
      with: {
        children: {
          where: includeInactive ? undefined : eq(categories.isActive, true),
          with: {
            products: {
              with: {
                items: true,
              },
            },
          },
        },
      },
      orderBy: [asc(categories.categoryName)],
    });

    return dataResponse(res, 200, 'success', rows, {
      message: 'Main categories retrieved successfully.',
    });
  },
);

// GET /api/categories/:id/subcategories
const getSubCategoriesBasedOnMainCategories = catchAsync(
  async function getSubCategoriesBasedOnMainCategories(req, res, next) {
    const parentId = parsePositiveInt(req.params.id);
    if (!parentId) {
      next(new AppError('Invalid category id.', 400));
    }

    const includeInactive = req.query.includeInactive === 'true';

    const conditions = [eq(categories.parentCategoryId, parentId)];
    if (!includeInactive) {
      conditions.push(eq(categories.isActive, true));
    }

    const rows = await db.query.categories.findMany({
      where: and(...conditions),

      orderBy: [asc(categories.categoryName)],
    });

    return dataResponse(res, 200, 'success', rows, {
      message: 'Subcategories retrieved successfully.',
    });
  },
);

// GET /api/categories/:id
const getCategoryById = catchAsync(
  async function getCategoryById(req, res, next) {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      next(new AppError('Invalid category id.', 400));
    }

    const activeOnly = req.query.activeOnly === 'true';

    const category = await db.query.categories.findFirst({
      where: activeOnly
        ? and(eq(categories.id, id), eq(categories.isActive, true))
        : eq(categories.id, id),
      with: {
        parent: true,
        children: activeOnly ? { where: eq(categories.isActive, true) } : true,
      },
    });

    if (!category) {
      next(new AppError('Category not found', 404));
    }

    return dataResponse(res, 200, 'success', category, {
      message: 'Category retrieved successfully.',
    });
  },
);

// GET /api/categories/:categorySlug
const getCategoryBySlug = catchAsync(
  async function getCategoryBySlug(req, res, next) {
    const slug = String(req.params.categorySlug || '')
      .trim()
      .toLowerCase();
    if (!slug) {
      next(new AppError('Category slug is required', 400));
    }

    const includeInactive = req.query.includeInactive === 'true';

    const conditions = [eq(categories.slug, slug)];
    if (!includeInactive) {
      conditions.push(eq(categories.isActive, true));
    }

    const category = await db.query.categories.findFirst({
      where: and(...conditions),
      with: {
        products: true,
      },
    });

    if (!category) {
      next(new AppError('Category not found', 404));
    }

    return dataResponse(res, 200, 'success', category, {
      message: 'Category retrieved successfully.',
    });
  },
);

// POST /api/categories
const createCategory = catchAsync(
  async function createCategory(req, res, next) {
    const { categoryName, parentCategoryId, slug, description, isActive } =
      req.body;

    const resolvedName = categoryName.trim();
    if (!resolvedName) {
      next(new AppError('categoryName is required', 400));
    }

    const rawParentId = parentCategoryId ?? null;
    let resolvedParentId = null;
    if (rawParentId !== null && rawParentId !== '') {
      resolvedParentId = parsePositiveInt(rawParentId);
      if (!resolvedParentId) {
        next(new AppError('Invalid parentCategoryId', 400));
      }

      const [parentExists] = await db
        .select({ id: categories.id })
        .from(categories)
        .where(eq(categories.id, resolvedParentId))
        .limit(1);

      if (!parentExists) {
        next(new AppError('Parent category does not exist', 400));
      }
    }

    const resolvedSlug = makeSlug(slug || resolvedName);
    if (!resolvedSlug) {
      next(new AppError('Could not generate a valid slug', 400));
    }

    const [created] = await db
      .insert(categories)
      .values({
        categoryName: resolvedName,
        parentCategoryId: resolvedParentId,
        slug: resolvedSlug,
        description: description ?? null,
        isActive: isActive ?? true,
      })
      .returning();

    return dataResponse(res, 201, 'success', created, {
      message: 'Category created successfully.',
    });
  },
);

// PATCH /api/categories/:id
const updateCategory = catchAsync(
  async function updateCategory(req, res, next) {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      next(new AppError('Invalid category id', 400));
    }

    const { categoryName, parentCategoryId, slug, description, isActive } =
      req.body;

    const updates = {
      updatedAt: new Date(),
    };

    const nextName = categoryName;
    if (nextName !== undefined) {
      const trimmed = String(nextName).trim();
      if (!trimmed) {
        next(new AppError('categoryName cannot be empty', 400));
      }
      updates.categoryName = trimmed;
      if (slug === undefined) {
        updates.slug = makeSlug(trimmed);
      }
    }

    if (slug !== undefined) {
      const nextSlug = makeSlug(slug);
      if (!nextSlug) {
        next(new AppError('Invalid slug', 400));
      }
      updates.slug = nextSlug;
    }

    const hasParentInput = parentCategoryId !== undefined;
    if (hasParentInput) {
      const rawParent = parentCategoryId;
      if (rawParent === null || rawParent === '') {
        updates.parentCategoryId = null;
      } else {
        const parsedParent = parsePositiveInt(rawParent);
        if (!parsedParent) {
          next(new AppError('Invalid parentCategoryId', 400));
        }
        if (parsedParent === id) {
          next(new AppError('A category cannot be its own parent', 400));
        }

        const [parentExists] = await db
          .select({ id: categories.id })
          .from(categories)
          .where(eq(categories.id, parsedParent))
          .limit(1);

        if (!parentExists) {
          next(new AppError('', 400));
        }

        updates.parentCategoryId = parsedParent;
      }
    }

    if (description !== undefined) {
      updates.description = description;
    }

    const nextActive = isActive;
    if (nextActive !== undefined) {
      updates.isActive = Boolean(nextActive);
    }

    const [updated] = await db
      .update(categories)
      .set(updates)
      .where(eq(categories.id, id))
      .returning();

    if (!updated) {
      next(new AppError('Category not found', 404));
    }

    return dataResponse(res, 200, 'success', updated, {
      message: 'Category updated successfully.',
    });
  },
);

// DELETE /api/categories/:id (soft delete -> isActive = false)
const deleteCategory = catchAsync(
  async function deleteCategory(req, res, next) {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      next(new AppError('Invalid category id', 400));
    }

    const [deactivated] = await db
      .update(categories)
      .set({
        isActive: false,
        updatedAt: new Date(),
      })
      .where(eq(categories.id, id))
      .returning();

    if (!deactivated) {
      next(new AppError('Category not found', 404));
    }

    return dataResponse(res, 200, 'success', deactivated, {
      message: 'Category deactivated successfully.',
    });
  },
);

export {
  getAllCategories,
  getMainCategories,
  getSubCategoriesBasedOnMainCategories,
  getCategoryById,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
  getCategorySummary,
  getCategoryStats,
};
