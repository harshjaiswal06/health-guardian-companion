const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const Disease = require("./src/models/Disease");
const healthRoutes = require("./src/routes/health");
const nutritionRoutes = require("./src/routes/nutrition");
const reminderRoutes = require("./src/routes/reminder");
const hospitalRoutes = require("./src/routes/hospitals");
const authRoutes = require("./src/routes/auth");

const app = express();

// Middleware
app.use(cors({ origin: "*", credentials: true }));
app.use(express.json());

// Simple request logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Health check
app.get("/api/status", (req, res) => {
  res.json({
    status: "running",
    service: "Health Guardian API",
    version: "1.0",
  });
});

// Routes
app.use("/health", healthRoutes);
app.use("/nutrition", nutritionRoutes);
app.use("/reminder", reminderRoutes);
app.use("/hospitals", hospitalRoutes);
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Health Guardian API running (Node + MongoDB)" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/health_guardian";
const PORT = process.env.PORT || 8000;

async function seedDiseasesIfEmpty() {
  const count = await Disease.countDocuments();
  if (count > 0) return;

  await Disease.insertMany([
    {
      name: "Common Cold",
      symptoms: ["runny nose", "sneezing", "sore throat", "mild fever"],
      riskLevel: "low",
      advice: "Rest, stay hydrated, and consider over-the-counter cold medicine.",
      description: "A viral infection of your nose and throat (upper respiratory tract).",
    },
    {
      name: "Flu (Influenza)",
      symptoms: ["fever", "chills", "headache", "body ache", "fatigue", "dry cough"],
      riskLevel: "medium",
      advice: "Rest, drink fluids, and consult a doctor if symptoms worsen or you are in a high‑risk group.",
      description: "A contagious respiratory illness caused by influenza viruses.",
    },
    {
      name: "Seasonal Allergies",
      symptoms: ["sneezing", "itchy eyes", "runny nose", "nasal congestion"],
      riskLevel: "low",
      advice: "Avoid allergens when possible and consider antihistamines or nasal sprays.",
      description: "An allergic response to outdoor or indoor allergens such as pollen or dust.",
    },
    {
      name: "Migraine",
      symptoms: ["throbbing headache", "nausea", "sensitivity to light", "sensitivity to sound"],
      riskLevel: "medium",
      advice: "Rest in a dark, quiet room and consult a doctor for preventive or acute treatment options.",
      description: "A headache disorder often accompanied by nausea and sensitivity to light and sound.",
    },
    {
      name: "COVID-19 (Suspected)",
      symptoms: ["fever", "dry cough", "loss of taste", "loss of smell", "shortness of breath"],
      riskLevel: "high",
      advice: "Isolate, wear a mask, get tested, and seek urgent care if you have difficulty breathing or chest pain.",
      description: "A viral respiratory illness caused by SARS‑CoV‑2.",
    },
  ]);

  console.log("Seeded default diseases collection");
}

// Error handling middleware (keep near the end)
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    error: "Internal Server Error",
    message: err.message,
  });
});

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("Connected to MongoDB");
    await seedDiseasesIfEmpty();
    app.listen(PORT, () => {
      console.log(`Server running on http://127.0.0.1:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

