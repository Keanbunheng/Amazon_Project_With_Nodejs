/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

export const up = (pgm) => {
  pgm.createTable('products', {
    id: 'id',
    category_id: {
      type: 'integer',
      notNull: true,
      references: {
        name: 'categories',
        columns: 'id', // or ['id']
      },
      onDelete: 'RESTRICT',
    },
    name: { type: 'varchar(255)', notNull: true },
    brand: { type: 'varchar(100)' },
    description: { type: 'text' },
    product_image: { type: 'varchar(500)' },
    status: {
      type: 'varchar(20)',
      notNull: true,
      default: 'active',
      check: "status IN ('draft', 'active', 'archived')",
    },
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

  // node-pg-migrate's createIndex doesn't have an `include` option,
  // so pgm.sql is used for INCLUDE indexes:
  pgm.sql(`
    CREATE INDEX idx_products_category_active
      ON products (category_id, id DESC)
      INCLUDE (name, brand)
      WHERE status = 'active';

    CREATE INDEX idx_products_brand_active
      ON products (brand)
      INCLUDE (id, name, category_id)
      WHERE status = 'active' AND brand IS NOT NULL;
  `);
};

export const down = (pgm) => {
  pgm.dropTable('products');
};
