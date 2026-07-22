const express = require("express");

const router = express.Router();

const {
  bulkUploadLogs,
  getLogs,
  deleteLogs,
} = require("../controllers/logs.controller");

router.post("/bulk-upload", bulkUploadLogs);

router.get("/", getLogs);

module.exports = router;
