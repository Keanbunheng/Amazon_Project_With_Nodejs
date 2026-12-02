import express from 'express';
import {
  getAllCategories,
  getMainCategories,
  getSubCategoriesBasedOnMainCategories,
  getCategoryById,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
  getCategorySummary,
  getCategoryStats,
} from '../app/controllers/categoriesController.js';
import { getProductItemOfProduct } from '../app/controllers/productsController.js';

const router = express.Router();

// Filtering
router.route('/main').get(getMainCategories);
router.route('/:id/subCategories').get(getSubCategoriesBasedOnMainCategories);
router.route('/category-summary').get(getCategorySummary);
router.route('/stats').get(getCategoryStats);

router.route('/:categorySlug').get(getCategoryBySlug);
router
  .route('/:categorySlug/products/:productId/items')
  .get(getProductItemOfProduct);

router.route('/').get(getAllCategories).post(createCategory);

router
  .route('/:id')
  .get(getCategoryById)
  .patch(updateCategory)
  .delete(deleteCategory);

export default router;
