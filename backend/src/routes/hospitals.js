const express = require("express");
const axios = require("axios");

const router = express.Router();

// GET /hospitals/nearby?lat=..&lng=..&radius=..
router.get("/nearby", async (req, res, next) => {
  try {
    const { lat, lng, radius = 5000 } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ error: "lat and lng are required" });
    }

    const apiKey = process.env.GOOGLE_PLACES_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "GOOGLE_PLACES_API_KEY not configured" });
    }

    const url = "https://maps.googleapis.com/maps/api/place/nearbysearch/json";

    const response = await axios.get(url, {
      params: {
        key: apiKey,
        location: `${lat},${lng}`,
        radius,
        type: "hospital",
        keyword: "hospital",
      },
    });

    const results = (response.data.results || []).map((place) => ({
      id: place.place_id,
      name: place.name,
      address: place.vicinity || place.formatted_address,
      rating: place.rating,
      userRatingsTotal: place.user_ratings_total,
      location: place.geometry?.location,
      openNow: place.opening_hours?.open_now ?? null,
    }));

    return res.json({ results });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

