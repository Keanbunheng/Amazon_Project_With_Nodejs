import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import AppError from './utils/appError.js';
import globalErrorHandler from './app/controllers/errorControllerhandler.js';
import categoriesRoute from './routes/categoriesRoute.js';
import productsRoute from './routes/productsRoute.js';
import productItemsRoute from './routes/productItemRoute.js';

const app = express();
const apiVersion = process.env.API_VERSION || '1';
app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'http://localhost:5174',
      'http://localhost:3000',
    ],
    credentials: false, // keep if you send cookies or auth headers with credentials
  }),
);
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}
app.use(express.static(`${import.meta.dirname}/public`));

app.use(`/api/v${apiVersion}/categories`, categoriesRoute);
app.use(`/api/v${apiVersion}/products`, productsRoute);
app.use(`/api/v${apiVersion}/productItem`, productItemsRoute);

app.use((req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});
app.use(globalErrorHandler);
export default app;
