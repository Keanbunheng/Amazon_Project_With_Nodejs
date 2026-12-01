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

const router = express.Router({ mergeParams: true });

// Filtering
router.route('/main').get(getMainCategories);
router.route('/:id/subCategories').get(getSubCategoriesBasedOnMainCategories);
router.route('/slug/:slug').get(getCategoryBySlug);
router.route('/category-summary').get(getCategorySummary);
router.route('/stats').get(getCategoryStats);

router.route('/').get(getAllCategories).post(createCategory);

router
  .route('/:id')
  .get(getCategoryById)
  .patch(updateCategory)
  .delete(deleteCategory);

export default router;
