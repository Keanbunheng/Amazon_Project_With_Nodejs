/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.createTable('product_items', {
    id: 'id',
    product_id: {
      type: 'integer',
      notNull: true,
      references: {
        name: 'products',
        columns: 'id',
      },
      onDelete: 'RESTRICT',
    },
    sku: { type: 'varchar(64)' },
    price: {
      type: 'decimal(10, 2)',
      notNull: true,
      check: 'price >= 0',
    },
    original_price: {
      type: 'decimal(10, 2)',
      check: 'original_price IS NULL OR original_price >= 0',
    },
    qty_in_stock: {
      type: 'integer',
      notNull: true,
      default: 0,
      check: 'qty_in_stock >= 0',
    },
    product_image: { type: 'varchar(500)' },
    attributes: {
      type: 'jsonb',
      notNull: true,
      default: pgm.func("'{}'::jsonb"),
    },
    weight_grams: {
      type: 'integer',
      check: 'weight_grams IS NULL OR weight_grams >= 0',
    },
    is_default: {
      type: 'boolean',
      notNull: true,
      default: false,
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

  pgm.createIndex('product_items', 'product_id', {
    name: 'idx_product_items_product_id',
  });

  pgm.sql(`
    CREATE INDEX idx_product_items_product_instock_price
      ON product_items (product_id, price ASC)
      INCLUDE (id, qty_in_stock, is_default)
      WHERE qty_in_stock > 0;
  `);
};

export const down = (pgm) => {
  pgm.dropTable('product_items');
};
