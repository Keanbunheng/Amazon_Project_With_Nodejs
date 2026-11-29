import express from 'express';
import morgan from 'morgan';
import AppError from './utils/appError.js';
import globalErrorHandler from './app/controllers/errorControllerhandler.js';
import categoriesRoute from './routes/categoriesRoute.js';
import productsRoute from './routes/productsRoute.js';
import productItemsRoute from './routes/productItemRoute.js';

const app = express();
const apiVersion = process.env.API_VERSION || '1';
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}
app.use(express.static(`${import.meta.dirname}/public`));

app.use(`/api/v${apiVersion}/categories`, categoriesRoute);
app.use(`/api/v${apiVersion}/products`, productsRoute);
app.use(`/api/v${apiVersion}/product_items`, productItemsRoute);

app.use((req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});
app.use(globalErrorHandler);
export default app;
