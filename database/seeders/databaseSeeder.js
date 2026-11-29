import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import pg from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import { sql } from 'drizzle-orm';
import * as schema from '../../app/models/index.js';

dotenv.config({
  path: path.resolve(import.meta.dirname, '../../config.env'),
});

const {
  categories,
  products: productsTable,
  productItems: productItemsTable,
} = schema;

const pool = new pg.Pool({
  host: process.env.HOST,
  port: Number(process.env.PORT) || 5432,
  database: process.env.DB,
  user: process.env.USER,
  password: String(process.env.PASSWORD ?? ''),
});

const db = drizzle(pool, { schema });

const loadJson = (relativePath) =>
  JSON.parse(
    fs.readFileSync(path.resolve(import.meta.dirname, relativePath), 'utf-8'),
  );

const stripId = (rows) =>
  rows.map((row) => {
    // eslint-disable-next-line no-unused-vars
    const { id, ...rest } = row;
    return rest;
  });

const rawMainCategories = loadJson(
  './Dev-Data/main-categoriesData-sample.json',
);
const rawSubCategories = loadJson('./Dev-Data/sub-categoriesData-sample.json');
const rawProducts = loadJson('./Dev-Data/productData-sample.json');
const rawProductItems = loadJson('./Dev-Data/product-item-sample.json');

const mainCategoriesData = stripId(rawMainCategories);
const subCategoriesData = stripId(rawSubCategories);
const productsData = stripId(rawProducts);
const productItemsData = stripId(rawProductItems);

// Uses oldRow.id when present in JSON, or 1-based index (idx + 1) if "id" was stripped
const buildIdMap = (oldRows, insertedRows) => {
  const map = new Map();
  oldRows.forEach((oldRow, idx) => {
    const newRow = insertedRows[idx];
    const sourceId = oldRow?.id ?? idx + 1;
    if (newRow?.id != null) {
      map.set(sourceId, newRow.id);
    }
  });
  return map;
};

const remapCamelForeignKey = (
  row,
  { camelKey, snakeKey, idMap, fallbackIdMap = null, allowNull = false },
) => {
  const rawValue = row[camelKey] ?? row[snakeKey];
  const nextRow = { ...row };
  if (snakeKey) delete nextRow[snakeKey];

  if (rawValue == null) {
    if (allowNull) {
      return { ...nextRow, [camelKey]: null };
    }
    throw new Error(
      `Missing required foreign key "${camelKey}" on row: ${JSON.stringify(row)}`,
    );
  }

  const numericValue =
    typeof rawValue === 'string' &&
    rawValue.trim() !== '' &&
    !Number.isNaN(Number(rawValue))
      ? Number(rawValue)
      : rawValue;

  const mappedValue =
    idMap.get(rawValue) ??
    idMap.get(numericValue) ??
    fallbackIdMap?.get(rawValue) ??
    fallbackIdMap?.get(numericValue);

  if (mappedValue == null) {
    throw new Error(
      `Unmapped foreign key "${camelKey}"=${JSON.stringify(rawValue)} (mapped size: ${idMap.size}) on row: ${JSON.stringify(row)}`,
    );
  }

  return {
    ...nextRow,
    [camelKey]: mappedValue,
  };
};

async function insertInBatches(
  tx,
  table,
  rows,
  { batchSize = 1000, returning = null } = {},
) {
  if (!Array.isArray(rows) || rows.length === 0) return [];

  const inserted = [];
  for (let i = 0; i < rows.length; i += batchSize) {
    const chunk = rows.slice(i, i + batchSize);
    if (returning) {
      // eslint-disable-next-line no-await-in-loop
      const part = await tx.insert(table).values(chunk).returning(returning);
      inserted.push(...part);
    } else {
      // eslint-disable-next-line no-await-in-loop
      await tx.insert(table).values(chunk);
    }
  }
  return inserted;
}

const finish = async (code) => {
  await pool.end();
  process.exit(code);
};

const importData = async () => {
  try {
    await db.transaction(async (tx) => {
      // 1. Insert main categories and map old/positional ID & slug -> new DB ID
      const insertedMain = await insertInBatches(
        tx,
        categories,
        mainCategoriesData,
        { returning: { id: categories.id, slug: categories.slug } },
      );

      const mainCategoryIdMap = new Map();
      rawMainCategories.forEach((rawRow, idx) => {
        const insertedRow = insertedMain[idx];
        if (!insertedRow) {
          throw new Error(
            `Mismatch between rawMainCategories (${rawMainCategories.length}) and insertedMain (${insertedMain.length}) at index ${idx}`,
          );
        }
        const oldId = rawRow?.id ?? idx + 1;
        mainCategoryIdMap.set(oldId, insertedRow.id);
        if (insertedRow.slug) {
          mainCategoryIdMap.set(insertedRow.slug, insertedRow.id);
        }
      });

      // 2. Remap parentCategoryId on subcategories, then insert & map new IDs
      const mappedSubCategories = subCategoriesData.map((row) =>
        remapCamelForeignKey(row, {
          camelKey: 'parentCategoryId',
          snakeKey: 'parent_category_id',
          idMap: mainCategoryIdMap,
          allowNull: true,
        }),
      );

      const insertedSub = await insertInBatches(
        tx,
        categories,
        mappedSubCategories,
        { returning: { id: categories.id, slug: categories.slug } },
      );

      const subCategoryIdMap = buildIdMap(rawSubCategories, insertedSub);
      const allCategoryIdMap = new Map(mainCategoryIdMap);

      const mainOffset = rawMainCategories.length;
      rawSubCategories.forEach((rawRow, idx) => {
        const insertedRow = insertedSub[idx];
        if (!insertedRow) {
          throw new Error(
            `Mismatch between rawSubCategories (${rawSubCategories.length}) and insertedSub (${insertedSub.length}) at index ${idx}`,
          );
        }
        const combinedPositionalId = mainOffset + idx + 1;
        allCategoryIdMap.set(combinedPositionalId, insertedRow.id);
        if (rawRow?.id != null) {
          allCategoryIdMap.set(rawRow.id, insertedRow.id);
        }
        if (insertedRow.slug) {
          allCategoryIdMap.set(insertedRow.slug, insertedRow.id);
        }
      });

      // 3. Remap categoryId on products, then insert & map new IDs
      const mappedProducts = productsData.map((row) =>
        remapCamelForeignKey(row, {
          camelKey: 'categoryId',
          snakeKey: 'category_id',
          idMap: allCategoryIdMap,
          fallbackIdMap: subCategoryIdMap,
        }),
      );

      const insertedProducts = await insertInBatches(
        tx,
        productsTable,
        mappedProducts,
        { returning: { id: productsTable.id } },
      );
      const productIdMap = buildIdMap(rawProducts, insertedProducts);

      // 4. Remap productId on product items, then insert
      const mappedProductItems = productItemsData.map((row) =>
        remapCamelForeignKey(row, {
          camelKey: 'productId',
          snakeKey: 'product_id',
          idMap: productIdMap,
        }),
      );

      await insertInBatches(tx, productItemsTable, mappedProductItems);
    });

    // eslint-disable-next-line no-console
    console.log('Data successfully loaded.');
    await finish(0);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to load seed data:', err);
    await finish(1);
  }
};

const deleteData = async () => {
  try {
    await db.transaction(async (tx) => {
      await tx.execute(
        sql`TRUNCATE TABLE ${productItemsTable}, ${productsTable}, ${categories} RESTART IDENTITY CASCADE`,
      );
    });

    // eslint-disable-next-line no-console
    console.log('Data successfully deleted and sequences reset.');
    await finish(0);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to delete seed data:', err);
    await finish(1);
  }
};
if (process.argv[2] === '--import') {
  importData();
} else if (process.argv[2] === '--delete') {
  deleteData();
}
