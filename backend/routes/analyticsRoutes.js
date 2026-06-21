const express = require("express");

const router = express.Router();

const {
  getAnalytics,
  createAnalytics,
  updateAnalytics,
  deleteAnalytics,
} = require("../controllers/analyticsController");

router.get("/", getAnalytics);

router.post("/", createAnalytics);

router.put("/:id", updateAnalytics);

router.delete("/:id", deleteAnalytics);

module.exports = router;