import { and, asc, eq, gt, ilike, lte } from 'drizzle-orm';
import { db } from '../../database/db.js';
import { productItems, products } from '../models/index.js';
import catchAsync from '../../utils/catchAsync.js';
import AppError from '../../utils/appError.js';
import { getAllFactory } from './factoryHandler.js';

const LOW_PRICE_MAX = 50;
const MEDIUM_PRICE_MAX = 200;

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

const parseNonNegativeInt = (value) => {
  const number = Number(value);
  return Number.isInteger(number) && number >= 0 ? number : null;
};

const parseNonNegativeNumber = (value) => {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
};

const parseBoolean = (value, fieldName) => {
  if (value === true || value === 'true') return true;
  if (value === false || value === 'false') return false;
  throw new AppError(`${fieldName} must be true or false.`, 400);
};

const getAllProductItems = getAllFactory(productItems, {
  resourceName: 'productItems',
  columns: {
    id: productItems.id,
    productId: productItems.productId,
    sku: productItems.sku,
    price: productItems.price,
    minPrice: productItems.price,
    maxPrice: productItems.price,
    qtyInStock: productItems.qtyInStock,
    createdAt: productItems.createdAt,
  },
  filters: { productId: 'eq', sku: 'eq', minPrice: 'gte', maxPrice: 'lte' },
  searchCols: [productItems.sku],
  sortable: {
    default: productItems.createdAt ?? productItems.id,
    price: productItems.price,
    qtyInStock: productItems.qtyInStock,
    createdAt: productItems.createdAt,
  },
  defaultLimit: 20,
  maxLimit: 100,
});

const getProductItems = catchAsync(async (req, res, next) => {
  const id = parsePositiveInt(req.params.id);
  if (!id) return next(new AppError('Invalid product item id.', 400));
  const item = await db.query.productItems.findFirst({
    where: eq(productItems.id, id),
    with: { product: true },
  });
  if (!item) return next(new AppError('Product item not found.', 404));
  return dataResponse(res, 200, 'success', item, {
    message: 'Product item retrieved successfully.',
  });
});

const getProductItemBySku = catchAsync(async (req, res, next) => {
  const sku = String(req.params.sku || '').trim();
  if (!sku) return next(new AppError('Product item SKU is required.', 400));
  const item = await db.query.productItems.findFirst({
    where: ilike(productItems.sku, sku),
    with: { product: true },
  });
  if (!item) return next(new AppError('Product item not found.', 404));
  return dataResponse(res, 200, 'success', item, {
    message: 'Product item retrieved successfully.',
  });
});

const getProductItemsByPrice = (where, message) => catchAsync(async (req, res) => {
  const rows = await db.query.productItems.findMany({
    where,
    with: { product: true },
    orderBy: [asc(productItems.price)],
  });
  return dataResponse(res, 200, 'success', rows, { message });
});

const getProductItemByLowPrice = getProductItemsByPrice(
  lte(productItems.price, LOW_PRICE_MAX),
  'Low-price product items retrieved successfully.',
);
const getProductItemByMediumPrice = getProductItemsByPrice(
  and(gt(productItems.price, LOW_PRICE_MAX), lte(productItems.price, MEDIUM_PRICE_MAX)),
  'Medium-price product items retrieved successfully.',
);
const getProductItemByHighPrice = getProductItemsByPrice(
  gt(productItems.price, MEDIUM_PRICE_MAX),
  'High-price product items retrieved successfully.',
);

const createProductItems = catchAsync(async (req, res, next) => {
  const {
    productId, sku, price, originalPrice, qtyInStock = 0, productImage,
    attributes = {}, weightGrams, isDefault = false,
  } = req.body;
  const resolvedProductId = parsePositiveInt(productId);
  if (!resolvedProductId) return next(new AppError('Valid productId is required.', 400));
  const product = await db.query.products.findFirst({
    where: eq(products.id, resolvedProductId),
    columns: { id: true },
  });
  if (!product) return next(new AppError('Product not found.', 400));

  const resolvedPrice = parseNonNegativeNumber(price);
  if (resolvedPrice === null) return next(new AppError('Valid price is required.', 400));
  const resolvedOriginalPrice = originalPrice == null || originalPrice === ''
    ? null : parseNonNegativeNumber(originalPrice);
  if (originalPrice != null && originalPrice !== '' && resolvedOriginalPrice === null) {
    return next(new AppError('Invalid originalPrice.', 400));
  }
  const resolvedQty = parsePositiveInt(qtyInStock) ?? (Number(qtyInStock) === 0 ? 0 : null);
  if (resolvedQty === null) return next(new AppError('Invalid qtyInStock.', 400));
  const resolvedWeight = weightGrams == null ? null : parseNonNegativeInt(weightGrams);
  if (weightGrams != null && resolvedWeight === null) {
    return next(new AppError('Invalid weightGrams.', 400));
  }

  let resolvedDefault;
  try {
    resolvedDefault = parseBoolean(isDefault, 'isDefault');
  } catch (error) {
    return next(error);
  }

  const [created] = await db.insert(productItems).values({
    productId: resolvedProductId,
    sku: sku ? String(sku).trim() : null,
    price: resolvedPrice,
    originalPrice: resolvedOriginalPrice,
    qtyInStock: resolvedQty,
    productImage: productImage ?? null,
    attributes,
    weightGrams: resolvedWeight,
    isDefault: resolvedDefault,
  }).returning();
  return dataResponse(res, 201, 'success', created, {
    message: 'Product item created successfully.',
  });
});

const updateProductItems = catchAsync(async (req, res, next) => {
  const id = parsePositiveInt(req.params.id);
  if (!id) return next(new AppError('Invalid product item id.', 400));
  const updates = { updatedAt: new Date() };
  const {
    productId, sku, price, originalPrice, qtyInStock,
    productImage, attributes, weightGrams, isDefault,
  } = req.body;

  if (productId !== undefined) {
    const resolvedProductId = parsePositiveInt(productId);
    if (!resolvedProductId) return next(new AppError('Invalid productId.', 400));
    const product = await db.query.products.findFirst({
      where: eq(products.id, resolvedProductId), columns: { id: true },
    });
    if (!product) return next(new AppError('Product not found.', 400));
    updates.productId = resolvedProductId;
  }
  if (sku !== undefined) updates.sku = sku === null ? null : String(sku).trim();
  if (price !== undefined) {
    updates.price = parseNonNegativeNumber(price);
    if (updates.price === null) return next(new AppError('Invalid price.', 400));
  }
  if (originalPrice !== undefined) {
    updates.originalPrice = originalPrice === null || originalPrice === ''
      ? null : parseNonNegativeNumber(originalPrice);
    if (originalPrice !== null && originalPrice !== '' && updates.originalPrice === null) {
      return next(new AppError('Invalid originalPrice.', 400));
    }
  }
  if (qtyInStock !== undefined) {
    updates.qtyInStock = parsePositiveInt(qtyInStock) ?? (Number(qtyInStock) === 0 ? 0 : null);
    if (updates.qtyInStock === null) return next(new AppError('Invalid qtyInStock.', 400));
  }
  if (productImage !== undefined) updates.productImage = productImage;
  if (attributes !== undefined) updates.attributes = attributes;
  if (weightGrams !== undefined) {
    updates.weightGrams = weightGrams === null ? null : parseNonNegativeInt(weightGrams);
    if (weightGrams !== null && updates.weightGrams === null) {
      return next(new AppError('Invalid weightGrams.', 400));
    }
  }
  if (isDefault !== undefined) {
    try {
      updates.isDefault = parseBoolean(isDefault, 'isDefault');
    } catch (error) {
      return next(error);
    }
  }

  const [updated] = await db.update(productItems).set(updates)
    .where(eq(productItems.id, id)).returning();
  if (!updated) return next(new AppError('Product item not found.', 404));
  return dataResponse(res, 200, 'success', updated, {
    message: 'Product item updated successfully.',
  });
});

const deleteProductItems = catchAsync(async (req, res, next) => {
  const id = parsePositiveInt(req.params.id);
  if (!id) return next(new AppError('Invalid product item id.', 400));
  const [deleted] = await db.delete(productItems)
    .where(eq(productItems.id, id)).returning();
  if (!deleted) return next(new AppError('Product item not found.', 404));
  return dataResponse(res, 200, 'success', deleted, {
    message: 'Product item deleted successfully.',
  });
});

export {
  getAllProductItems,
  getProductItems,
  getProductItemBySku,
  getProductItemByLowPrice,
  getProductItemByMediumPrice,
  getProductItemByHighPrice,
  createProductItems,
  updateProductItems,
  deleteProductItems,
};
