import express from 'express');
import app = express();
import postsRoute from './routes/postsRoutes');

app.use(express.urlencoded({ extended: true }));

// app.get("/", (req, res) => {
//   res.send("Hello World");
// });

app.use('/api/posts', postsRoute);

export default app;
