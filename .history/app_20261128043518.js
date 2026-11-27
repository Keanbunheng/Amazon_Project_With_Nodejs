const express = require("express");
const app = express();
const postsRoute = require("./routes/postsRoutes");

app.use(express.urlencoded({ extended: true }));

// app.get("/", (req, res) => {
//   res.send("Hello World");
// });

app.use("/api/posts", postsRoute);

module.exports = app;
