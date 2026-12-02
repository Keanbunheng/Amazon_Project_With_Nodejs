import express from 'express';
import {
  createProductItems,
  deleteProductItems,
  getAllProductItems,
  getProductItemByHighPrice,
  getProductItemByLowPrice,
  getProductItemByMediumPrice,
  getProductItemBySku,
  getProductItems,
  updateProductItems,
} from '../app/controllers/productItemsController.js';

const router = express.Router({ mergeParams: true });

router.route('/').get(getAllProductItems).post(createProductItems);
router.get('/lowPrice', getProductItemByLowPrice);
router.get('/mediumPrice', getProductItemByMediumPrice);
router.get('/highPrice', getProductItemByHighPrice);

// /:id and /:sku have the same URL shape. Numeric values are IDs;
// all other values are treated as SKUs.
router.get('/:value', (req, res, next) => {
  if (/^\d+$/.test(req.params.value)) {
    req.params.id = req.params.value;
    return getProductItems(req, res, next);
  }
  req.params.sku = req.params.value;
  return getProductItemBySku(req, res, next);
});


router.route('/:id').patch(updateProductItems).delete(deleteProductItems);

export default router;
