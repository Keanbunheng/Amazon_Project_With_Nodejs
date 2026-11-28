/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

export const up = (pgm) => {
  pgm.createTable('categories', {
    id: 'id',
    parent_category_id: {
      type: 'integer',
      references: {
        name: 'categories',
        columns: 'id',
      },
      onDelete: 'SET NULL',
    },
    category_name: { type: 'varchar(150)', notNull: true },
    slug: { type: 'varchar(150)', notNull: true, unique: true },
    description: { type: 'text' },
    is_active: { type: 'boolean', notNull: true, default: true },
    created_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('current_timestamp'),
    },
    updated_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('current_timestamp'),
    },
  });

  pgm.createIndex('categories', 'parent_category_id', {
    name: 'idx_categories_parent_category_id',
  });

  pgm.createIndex('categories', ['parent_category_id', 'category_name'], {
    name: 'idx_categories_active_parent',
    where: 'is_active = TRUE',
  });
};

export const down = (pgm) => {
  pgm.dropTable('categories');
};
