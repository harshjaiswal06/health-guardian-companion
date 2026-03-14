const express = require("express");

const router = express.Router();

// GET /nutrition/plan
router.get("/plan", (req, res) => {
  res.json({
    breakfast: "Oats and fruits",
    lunch: "Rice, vegetables, dal",
    dinner: "Light salad and soup",
  });
});

module.exports = router;

