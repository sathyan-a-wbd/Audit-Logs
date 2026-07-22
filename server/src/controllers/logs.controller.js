const Log = require("../models/log");

const bulkUploadLogs = async (req, res) => {
  try {
    let log = req.body;
    if (!Array.isArray(log)) {
      return res.status(400).json({ message: "Logs must be array" });
    }

    await Log.insertMany(log);
    res.status(201).json({
      message: "Logs uploaded successfully.",
      total: log.length,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getLogs = async (req, res) => {
  try {
    let {
      page = 1,
      limit = 20,
      search,
      severity,
      status,
      role,
      sortBy = "timestamp",
      order = "desc",
    } = req.query;

    const query = {};

    // filters

    if (severity) {
      query.severity = severity;
    }

    if (status) {
      query.status = status;
    }

    if (role) {
      query.role = role;
    }

    // search

    if (search) {
      query.$or = [
        {
          actor: {
            $regex: search,
            $options: "i",
          },
        },

        {
          action: {
            $regex: search,
            $options: "i",
          },
        },

        {
          resource: {
            $regex: search,
            $options: "i",
          },
        },

        {
          ipAddress: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    page = Number(page);

    limit = Number(limit);

    const skip = (page - 1) * limit;

    const totalRecords = await Log.countDocuments(query);

    const logs = await Log.find(query)

      .sort({
        [sortBy]: order === "asc" ? 1 : -1,
      })

      .skip(skip)

      .limit(limit);

    res.status(200).json({
      totalRecords,

      totalPages: Math.ceil(totalRecords / limit),

      currentPage: page,

      logs,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  bulkUploadLogs,
  getLogs,
};
