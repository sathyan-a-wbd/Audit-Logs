const mongoose = require("mongoose");

const logSchema = new mongoose.Schema(
  {
    actor: {
      type: String,
      required: true,
      index: true,
    },

    role: {
      type: String,
      index: true,
    },

    action: String,

    resource: String,

    resourceType: String,

    ipAddress: String,

    region: String,

    severity: {
      type: String,
      index: true,
    },

    status: {
      type: String,
      index: true,
    },

    timestamp: {
      type: Date,
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Log", logSchema);
