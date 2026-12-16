/***
 * creates the Express instance,
 * registers middleware, mounts routes, sets up error handling,
 * then exports the app.
 *  ***/
import express from "express";
import aboutRoutes from "./routes/aboutRoutes.js";

const app = express();

// global middleware
const allowedOrigin = process.env.CORS_ORIGIN || "http://localhost:5173";
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", allowedOrigin);
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // reads values from html form data

// sample route
app.get("/", (req, res) => {
  res.send("Hello World sss!!");
});

app.use("/api/about", aboutRoutes);

// error handler middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message });
});

export default app;
