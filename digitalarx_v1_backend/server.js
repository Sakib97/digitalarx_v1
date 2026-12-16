/***
 * starts the server, listens for incoming requests,
 * and handles termination signals.
 * ***/

import "dotenv/config";
import app from "./src/app.js";
import pool from "./src/config/db.js";

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

process.on("SIGTERM", () => {
  server.close(async () => {
    await pool.end();
    console.log("Server closed");
  });
});