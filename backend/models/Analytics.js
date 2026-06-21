const mongoose = require("mongoose");

const analyticsSchema = new mongoose.Schema(
  {
    month: String,

    revenue: Number,

    users: Number,

    activeUsers: Number,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Analytics",
  analyticsSchema
);