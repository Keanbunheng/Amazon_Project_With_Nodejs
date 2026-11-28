import { and, asc, eq, isNull } from 'drizzle-orm';
import { db } from '../../database/db.js';
import { categories } from '../models/index.js';
import catchAsync from '../../utils/catchAsync.js';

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

// GET /api/categories
const getAllCategories = catchAsync(
  async function getAllCategories(req, res, next) {
    const includeInactive = req.query.includeInactive === 'true';

    const rows = await db.query.categories.findMany({
      where: includeInactive ? undefined : eq(categories.isActive, true),
      with: {
        parent: true,
        children: includeInactive
          ? true
          : { where: eq(categories.isActive, true) },
      },
      orderBy: [asc(categories.id)],
    });

    res.status(200).json({
      status: 'success',
      results: rows.length,
      data: rows,
    });
  },
);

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
        children: includeInactive
          ? true
          : { where: eq(categories.isActive, true) },
      },
      orderBy: [asc(categories.categoryName)],
    });

    res.status(200).json({
      status: 'success',
      results: rows.length,
      data: rows,
    });
  },
);

// GET /api/categories/:id/subcategories
const getSubCategoriesBasedOnMainCategories = catchAsync(
  async function getSubCategoriesBasedOnMainCategories(req, res, next) {
    const parentId = parsePositiveInt(req.params.id);
    if (!parentId) {
      return res.status(400).json({
        status: 'fail',
        message: 'Invalid category id',
      });
    }

    const includeInactive = req.query.includeInactive === 'true';

    const conditions = [eq(categories.parentCategoryId, parentId)];
    if (!includeInactive) {
      conditions.push(eq(categories.isActive, true));
    }

    const rows = await db.query.categories.findMany({
      where: and(...conditions),
      with: {
        parent: true,
      },
      orderBy: [asc(categories.categoryName)],
    });

    res.status(200).json({
      status: 'success',
      results: rows.length,
      data: rows,
    });
  },
);

// GET /api/categories/:id
const getCategoryById = catchAsync(
  async function getCategoryById(req, res, next) {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      return res.status(400).json({
        status: 'fail',
        message: 'Invalid category id',
      });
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
      return res.status(404).json({
        status: 'fail',
        message: 'Category not found',
      });
    }

    res.status(200).json({
      status: 'success',
      data: category,
    });
  },
);

// GET /api/categories/slug/:slug
const getCategoryBySlug = catchAsync(
  async function getCategoryBySlug(req, res, next) {
    const slug = String(req.params.slug || '')
      .trim()
      .toLowerCase();
    if (!slug) {
      return res.status(400).json({
        status: 'fail',
        message: 'Category slug is required',
      });
    }

    const includeInactive = req.query.includeInactive === 'true';

    const conditions = [eq(categories.slug, slug)];
    if (!includeInactive) {
      conditions.push(eq(categories.isActive, true));
    }

    const category = await db.query.categories.findFirst({
      where: and(...conditions),
      with: {
        parent: true,
        children: includeInactive
          ? true
          : { where: eq(categories.isActive, true) },
      },
    });

    if (!category) {
      return res.status(404).json({
        status: 'fail',
        message: 'Category not found',
      });
    }

    res.status(200).json({
      status: 'success',
      data: category,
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
      return res.status(400).json({
        status: 'fail',
        message: 'categoryName is required',
      });
    }

    const rawParentId = parentCategoryId ?? null;
    let resolvedParentId = null;
    if (rawParentId !== null && rawParentId !== '') {
      resolvedParentId = parsePositiveInt(rawParentId);
      if (!resolvedParentId) {
        return res.status(400).json({
          status: 'fail',
          message: 'Invalid parentCategoryId',
        });
      }

      const [parentExists] = await db
        .select({ id: categories.id })
        .from(categories)
        .where(eq(categories.id, resolvedParentId))
        .limit(1);

      if (!parentExists) {
        return res.status(400).json({
          status: 'fail',
          message: 'Parent category does not exist',
        });
      }
    }

    const resolvedSlug = makeSlug(slug || resolvedName);
    if (!resolvedSlug) {
      return res.status(400).json({
        status: 'fail',
        message: 'Could not generate a valid slug',
      });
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

    res.status(201).json({
      status: 'success',
      data: created,
    });
  },
);

// PATCH /api/categories/:id
const updateCategory = catchAsync(
  async function updateCategory(req, res, next) {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      return res.status(400).json({
        status: 'fail',
        message: 'Invalid category id',
      });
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
        return res.status(400).json({
          status: 'fail',
          message: 'categoryName cannot be empty',
        });
      }
      updates.categoryName = trimmed;
      if (slug === undefined) {
        updates.slug = makeSlug(trimmed);
      }
    }

    if (slug !== undefined) {
      const nextSlug = makeSlug(slug);
      if (!nextSlug) {
        return res.status(400).json({
          status: 'fail',
          message: 'Invalid slug',
        });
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
          return res.status(400).json({
            status: 'fail',
            message: 'Invalid parentCategoryId',
          });
        }
        if (parsedParent === id) {
          return res.status(400).json({
            status: 'fail',
            message: 'A category cannot be its own parent',
          });
        }

        const [parentExists] = await db
          .select({ id: categories.id })
          .from(categories)
          .where(eq(categories.id, parsedParent))
          .limit(1);

        if (!parentExists) {
          return res.status(400).json({
            status: 'fail',
            message: 'Parent category does not exist',
          });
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
      return res.status(404).json({
        status: 'fail',
        message: 'Category not found',
      });
    }

    res.status(200).json({
      status: 'success',
      data: updated,
    });
  },
);

// DELETE /api/categories/:id (soft delete -> isActive = false)
const deleteCategory = catchAsync(
  async function deleteCategory(req, res, next) {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      return res.status(400).json({
        status: 'fail',
        message: 'Invalid category id',
      });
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
      return res.status(404).json({
        status: 'fail',
        message: 'Category not found',
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Category deactivated',
      data: deactivated,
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
};
