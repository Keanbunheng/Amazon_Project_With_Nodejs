import express from 'express';
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProduct,
  getProductByBrand,
  getProductItemOfProduct,
  updateProduct,
  getProductCard,
} from '../app/controllers/productsController.js';

const router = express.Router({ mergeParams: true });

router.route('/:productId/:productItemId').get(getProductCard);

router.route('/').get(getAllProducts).post(createProduct);

// /:id and /:brand have the same URL shape. Numeric values are IDs;
// nonnumeric values are treated as brands.
router.get('/:value', (req, res, next) => {
  if (/^\d+$/.test(req.params.value)) {
    req.params.id = req.params.value;
    return getProduct(req, res, next);
  }
  req.params.brand = req.params.value;
  return getProductByBrand(req, res, next);
});

router.route('/:id').patch(updateProduct).delete(deleteProduct);

export default router;
