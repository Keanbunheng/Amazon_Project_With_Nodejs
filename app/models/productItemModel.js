import { sql } from 'drizzle-orm';
import {
  pgTable,
  serial,
  integer,
  varchar,
  timestamp,
  numeric,
  jsonb,
  index,
  uniqueIndex,
  check,
  boolean,
} from 'drizzle-orm/pg-core';
import Products from './productsModel.js';

export const productItems = pgTable(
  'product_items',
  {
    id: serial('id').primaryKey(),
    productId: integer('product_id')
      .notNull()
      .references(() => Products.id, { onDelete: 'restrict' }),
    sku: varchar('sku', { length: 64 }),
    price: numeric('price', { precision: 10, scale: 2 }).notNull(),
    originalPrice: numeric('original_price', { precision: 10, scale: 2 }),
    qtyInStock: integer('qty_in_stock').notNull().default(0),
    productImage: varchar('product_image', { length: 500 }),
    attributes: jsonb('attributes').notNull().default({}),
    weightGrams: integer('weight_grams'),
    isDefault: boolean('is_default').notNull().default(false),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    check('product_items_price_check', sql`${table.price} >= 0`),
    check(
      'product_items_original_price_check',
      sql`${table.originalPrice} IS NULL OR ${table.originalPrice} >= 0`,
    ),
    check('product_items_qty_check', sql`${table.qtyInStock} >= 0`),
    check(
      'product_items_weight_check',
      sql`${table.weightGrams} IS NULL OR ${table.weightGrams} >= 0`,
    ),
    uniqueIndex('uq_product_items_sku_not_null')
      .on(table.sku)
      .where(sql`${table.sku} IS NOT NULL`),
    index('idx_product_items_product_id').on(table.productId),
    index('idx_product_items_product_instock_price')
      .on(table.productId, table.price)
      .where(sql`${table.qtyInStock} > 0`),
  ],
);

export default productItems;
