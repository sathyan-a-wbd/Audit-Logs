const express = require("express");
const cors = require("cors");

const logsRoutes = require("./src/routes/logs.route");

const app = express();

app.use(
  cors({
    origin: ["https://audit-log-manager.netlify.app", "http://localhost:5173"],
  }),
);

app.use(
  express.json({
    limit: "50mb",
  }),
);

app.use("/api/logs", logsRoutes);

app.get("/", (req, res) => {
  res.send("API running");
});

module.exports = app;
