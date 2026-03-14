const express = require("express");
const User = require("../models/User");

const router = express.Router();

// POST /auth/register
router.post("/register", async (req, res, next) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({ error: "Email, password, and name are required" });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters" });
    }
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ error: "Email already registered" });
    }
    const user = await User.create({ email, password, name });
    const safe = { _id: user._id, email: user.email, name: user.name };
    return res.status(201).json({ user: safe });
  } catch (err) {
    next(err);
  }
});

// POST /auth/login
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    const ok = await user.comparePassword(password);
    if (!ok) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    const safe = { _id: user._id, email: user.email, name: user.name };
    return res.json({ user: safe });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
