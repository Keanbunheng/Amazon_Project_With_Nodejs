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

router.route('/').get(getAllCategories).post(createCategory);

export default router;
