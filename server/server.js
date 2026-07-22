const dns = require("node:dns/promises");
dns.setServers(["1.1.1.1", "1.0.0.1"]);
require("dotenv").config();

const express = require("express");

const connectDB = require("./src/config/db");

const logsRoutes = require("./src/routes/logs.route");
const cors = require("cors");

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

connectDB();

app.use("/api/logs", logsRoutes);

app.get("/", (req, res) => {
  res.send("API running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
