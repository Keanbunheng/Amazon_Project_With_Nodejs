import { and, asc, eq, ilike } from 'drizzle-orm';
import { db } from '../../database/db.js';
import { categories, productItems, products } from '../models/index.js';
import catchAsync from '../../utils/catchAsync.js';
import AppError from '../../utils/appError.js';
import { getAllFactory } from './factoryHandler.js';

const dataResponse = (res, statusCode, status, data, options = {}) =>
  res.status(statusCode).json({
    status,
    ...(options.message && { message: options.message }),
    ...(Array.isArray(data) && { results: data.length }),
    data,
  });

const parsePositiveInt = (value) => {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : null;
};

const parseStatus = (value) => {
  const status = String(value ?? '')
    .trim()
    .toLowerCase();
  return ['draft', 'active', 'archived'].includes(status) ? status : null;
};

const getAllProducts = getAllFactory(products, {
  resourceName: 'products',
  columns: {
    id: products.id,
    categoryId: products.categoryId,
    name: products.name,
    brand: products.brand,
    status: products.status,
    createdAt: products.createdAt,
  },
  filters: { categoryId: 'eq', brand: 'eq', status: 'eq' },
  searchCols: [products.name, products.brand, products.description],
  sortable: {
    default: products.createdAt ?? products.id,
    name: products.name,
    brand: products.brand,
    createdAt: products.createdAt,
  },
  defaultLimit: 20,
  maxLimit: 100,
});

const getProduct = catchAsync(async (req, res, next) => {
  const id = parsePositiveInt(req.params.id);
  if (!id) return next(new AppError('Invalid product id.', 400));

  const product = await db.query.products.findFirst({
    where: eq(products.id, id),
    with: { category: true, items: true },
  });
  if (!product) return next(new AppError('Product not found.', 404));

  return dataResponse(res, 200, 'success', product, {
    message: 'Product retrieved successfully.',
  });
});

const getProductByBrand = catchAsync(async (req, res, next) => {
  const brand = String(req.params.brand || '').trim();
  if (!brand) return next(new AppError('Product brand is required.', 400));

  const rows = await db.query.products.findMany({
    where: ilike(products.brand, brand),
    with: { category: true },
    orderBy: [asc(products.name)],
  });
  return dataResponse(res, 200, 'success', rows, {
    message: 'Products retrieved successfully.',
  });
});

// GET /api/v1/categories/:categorySlug/products/:productId/items
const getProductItemOfProduct = catchAsync(async (req, res, next) => {
  const { categorySlug, productId: rawProductId } = req.params;
  const productId = parsePositiveInt(rawProductId);

  if (!productId || !categorySlug) {
    return next(new AppError('Invalid product id or category slug.', 400));
  }

  const [product] = await db
    .select({ id: products.id })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(and(eq(products.id, productId), eq(categories.slug, categorySlug)))
    .limit(1);

  if (!product) {
    return next(new AppError('Product not found.', 404));
  }

  const rows = await db.query.productItems.findMany({
    where: (item) => eq(item.productId, productId),
    orderBy: (item) => [asc(item.price)],
  });

  return dataResponse(res, 200, 'success', rows, {
    message: 'Product items retrieved successfully.',
  });
});

// GET /api/v1/categories/:slug/:product_id
// const getProductBySubcategorySlug = catchAsync(
//   async function getProductBySubcategorySlug(req, res, next) {
//     const slug = String(req.params.slug || '')
//       .trim()
//       .toLowerCase();
//     if (!slug) {
//       next(new AppError('Category slug is required', 400));
//     }

//     const includeInactive = req.query.includeInactive === 'true';

//     const conditions = [eq(categories.slug, slug)];
//     if (!includeInactive) {
//       conditions.push(eq(categories.isActive, true));
//     }

//     const category = await db.query.categories.findFirst({
//       where: and(...conditions),
//       with: {
//         parent: true,
//         children: includeInactive
//           ? true
//           : { where: eq(categories.isActive, true) },
//       },
//     });

//     if (!category) {
//       next(new AppError('Category not found', 404));
//     }

//     return dataResponse(res, 200, 'success', category, {
//       message: 'Category retrieved successfully.',
//     });
//   },
// );

const createProduct = catchAsync(async (req, res, next) => {
  const {
    categoryId,
    name,
    brand,
    description,
    productImage,
    status = 'active',
  } = req.body;
  const resolvedName = String(name ?? '').trim();
  if (!resolvedName)
    return next(new AppError('Product name is required.', 400));

  const resolvedCategoryId = parsePositiveInt(categoryId);
  if (!resolvedCategoryId)
    return next(new AppError('Valid categoryId is required.', 400));
  const category = await db.query.categories.findFirst({
    where: eq(categories.id, resolvedCategoryId),
    columns: { id: true },
  });
  if (!category) return next(new AppError('Category not found.', 400));

  const resolvedStatus = parseStatus(status);
  if (!resolvedStatus)
    return next(new AppError('Invalid product status.', 400));

  const [created] = await db
    .insert(products)
    .values({
      categoryId: resolvedCategoryId,
      name: resolvedName,
      brand: brand ? String(brand).trim() : null,
      description: description ?? null,
      productImage: productImage ?? null,
      status: resolvedStatus,
    })
    .returning();
  return dataResponse(res, 201, 'success', created, {
    message: 'Product created successfully.',
  });
});

const updateProduct = catchAsync(async (req, res, next) => {
  const id = parsePositiveInt(req.params.id);
  if (!id) return next(new AppError('Invalid product id.', 400));
  const updates = { updatedAt: new Date() };
  const { categoryId, name, brand, description, productImage, status } =
    req.body;

  if (categoryId !== undefined) {
    const resolvedCategoryId = parsePositiveInt(categoryId);
    if (!resolvedCategoryId)
      return next(new AppError('Invalid categoryId.', 400));
    const category = await db.query.categories.findFirst({
      where: eq(categories.id, resolvedCategoryId),
      columns: { id: true },
    });
    if (!category) return next(new AppError('Category not found.', 400));
    updates.categoryId = resolvedCategoryId;
  }
  if (name !== undefined) {
    updates.name = String(name).trim();
    if (!updates.name)
      return next(new AppError('Product name cannot be empty.', 400));
  }
  if (brand !== undefined)
    updates.brand = brand === null ? null : String(brand).trim();
  if (description !== undefined) updates.description = description;
  if (productImage !== undefined) updates.productImage = productImage;
  if (status !== undefined) {
    updates.status = parseStatus(status);
    if (!updates.status)
      return next(new AppError('Invalid product status.', 400));
  }

  const [updated] = await db
    .update(products)
    .set(updates)
    .where(eq(products.id, id))
    .returning();
  if (!updated) return next(new AppError('Product not found.', 404));
  return dataResponse(res, 200, 'success', updated, {
    message: 'Product updated successfully.',
  });
});

const deleteProduct = catchAsync(async (req, res, next) => {
  const id = parsePositiveInt(req.params.id);
  if (!id) return next(new AppError('Invalid product id.', 400));
  const [archived] = await db
    .update(products)
    .set({ status: 'archived', updatedAt: new Date() })
    .where(eq(products.id, id))
    .returning();
  if (!archived) return next(new AppError('Product not found.', 404));
  return dataResponse(res, 200, 'success', archived, {
    message: 'Product archived successfully.',
  });
});

export {
  getAllProducts,
  getProduct,
  getProductByBrand,
  getProductItemOfProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};
