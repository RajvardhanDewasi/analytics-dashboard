const Analytics = require("../models/Analytics");

const getAnalytics = async (req, res) => {
  try {
    const analytics = await Analytics.find();

    res.json(analytics);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const createAnalytics = async (req, res) => {
  try {
    const analytics = await Analytics.create(req.body);

    res.status(201).json(analytics);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const updateAnalytics = async (req, res) => {
  try {
    const analytics = await Analytics.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(analytics);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const deleteAnalytics = async (req, res) => {
  try {
    await Analytics.findByIdAndDelete(req.params.id);

    res.json({
      message: "Analytics Deleted",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  getAnalytics,
  createAnalytics,
  updateAnalytics,
  deleteAnalytics,
};