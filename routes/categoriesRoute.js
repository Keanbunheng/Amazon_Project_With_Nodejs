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
} from '../app/controllers/categoriesController.js';

const router = express.Router();

// Filtering
router.route('/main').get(getMainCategories);
router.route('/:id/subcategories').get(getSubCategoriesBasedOnMainCategories);
router.route('/slug/:slug').get(getCategoryBySlug);

router.route('/').get(getAllCategories).post(createCategory);

router
  .route('/:id')
  .get(getCategoryById)
  .patch(updateCategory)
  .delete(deleteCategory);

export default router;
