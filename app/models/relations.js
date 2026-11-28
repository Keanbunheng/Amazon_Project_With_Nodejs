import { relations } from 'drizzle-orm';
import Categories from './categoriesModel.js';
import Products from './productsModel.js';
import ProductItems from './productItemModel.js';

export const categoriesRelations = relations(Categories, ({ one, many }) => ({
  parent: one(Categories, {
    fields: [Categories.parentCategoryId],
    references: [Categories.id],
    relationName: 'category_tree',
  }),
  children: many(Categories, {
    relationName: 'category_tree',
  }),
  products: many(Products),
}));

export const ProductsRelations = relations(Products, ({ one, many }) => ({
  category: one(Categories, {
    fields: [Products.categoryId],
    references: [Categories.id],
  }),
  items: many(ProductItems),
}));

export const productItemsRelations = relations(ProductItems, ({ one }) => ({
  product: one(Products, {
    fields: [ProductItems.productId],
    references: [Products.id],
  }),
}));

// export default ;
