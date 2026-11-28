import { sql } from 'drizzle-orm';
import {
  pgTable,
  serial,
  integer,
  varchar,
  text,
  boolean,
  timestamp,
  index,
  check,
} from 'drizzle-orm/pg-core';

export const categories = pgTable(
  'categories',
  {
    id: serial('id').primaryKey(),
    parentCategoryId: integer('parent_category_id').references(
      () => categories.id,
      { onDelete: 'set null' },
    ),
    categoryName: varchar('category_name', { length: 150 }).notNull().unique(),
    slug: varchar('slug', { length: 150 }).notNull().unique(),
    description: text('description'),
    isActive: boolean('is_active').notNull().default(true),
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
      'categories_no_self_parent_check',
      sql`${table.parentCategoryId} IS NULL OR ${table.parentCategoryId} <> ${table.id}`,
    ),
    index('idx_categories_parent_id').on(table.parentCategoryId),
    index('idx_categories_is_active').on(table.isActive),
  ],
);

export default categories;
