const express = require("express");
const Disease = require("../models/Disease");

const router = express.Router();

// POST /health/symptoms
// Body: { "symptoms": ["fever", "cough"] }
router.post("/symptoms", async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!Array.isArray(symptoms)) {
      return res.status(400).json({ error: "symptoms must be an array of strings" });
    }

    const normalized = symptoms.map((s) => String(s).toLowerCase().trim()).filter(Boolean);

    if (!normalized.length) {
      return res.status(400).json({ error: "at least one symptom is required" });
    }

    const diseases = await Disease.find();

    // Simple matching: count overlapping symptoms
    const matches = diseases
      .map((d) => {
        const diseaseSymptoms = d.symptoms.map((s) => s.toLowerCase().trim());
        const overlap = normalized.filter((s) => diseaseSymptoms.includes(s));
        return {
          id: d._id,
          name: d.name,
          matchedSymptoms: overlap,
          totalSymptoms: diseaseSymptoms.length,
          riskLevel: d.riskLevel,
          advice: d.advice,
          description: d.description,
          score: overlap.length / Math.max(diseaseSymptoms.length, 1),
        };
      })
      .filter((m) => m.matchedSymptoms.length > 0)
      .sort((a, b) => b.score - a.score);

    if (!matches.length) {
      return res.json({
        possible_issue: "Unknown",
        risk_level: "unknown",
        advice: "Symptoms do not clearly match our predefined conditions. Please consult a doctor for a professional evaluation.",
        matches: [],
      });
    }

    const top = matches[0];

    return res.json({
      possible_issue: top.name,
      risk_level: top.riskLevel,
      advice: top.advice,
      description: top.description,
      matched_symptoms: top.matchedSymptoms,
      all_matches: matches,
    });
  } catch (err) {
    console.error("Error checking symptoms:", err);
    return res.status(500).json({ error: "Failed to analyze symptoms" });
  }
});

module.exports = router;

