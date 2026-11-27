import express from 'express';
// import postsRoute from './routes/postsRoutes';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.get("/", (req, res) => {
//   res.send("Hello World");
// });

// app.use('/api/posts', postsRoute);

export default app;
