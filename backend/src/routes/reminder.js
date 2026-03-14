const express = require("express");
const Reminder = require("../models/Reminder");

const router = express.Router();

// POST /reminder
// Body: { "name": "Medicine A", "time": "8:00 AM" }
router.post("/", async (req, res) => {
  try {
    const { name, time } = req.body;

    if (!name || !time) {
      return res.status(400).json({ error: "name and time are required" });
    }

    const reminder = await Reminder.create({ name, time });
    return res.status(201).json(reminder);
  } catch (err) {
    console.error("Error creating reminder:", err);
    return res.status(500).json({ error: "Failed to create reminder" });
  }
});

// GET /reminder
router.get("/", async (req, res) => {
  try {
    const reminders = await Reminder.find().sort({ createdAt: -1 });
    return res.json(reminders);
  } catch (err) {
    console.error("Error fetching reminders:", err);
    return res.status(500).json({ error: "Failed to fetch reminders" });
  }
});

module.exports = router;

