import { sql } from 'drizzle-orm';
import {
  pgTable,
  serial,
  integer,
  varchar,
  text,
  timestamp,
  index,
  check,
} from 'drizzle-orm/pg-core';
import Categories from './categoriesModel.js';

export const products = pgTable(
  'products',
  {
    id: serial('id').primaryKey(),
    categoryId: integer('category_id')
      .notNull()
      .references(() => Categories.id, { onDelete: 'restrict' }),
    name: varchar('name', { length: 255 }).notNull(),
    brand: varchar('brand', { length: 100 }),
    description: text('description'),
    productImage: varchar('product_image', { length: 500 }),
    status: varchar('status', { length: 20 }).notNull().default('active'),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    check(
      'products_status_check',
      sql`${table.status} IN ('draft', 'active', 'archived')`,
    ),
    index('idx_products_category_active')
      .on(table.categoryId, table.id.desc())
      .where(sql`${table.status} = 'active'`),
    index('idx_products_brand_active')
      .on(table.brand)
      .where(sql`${table.status} = 'active' AND ${table.brand} IS NOT NULL`),
  ],
);

export default products;
