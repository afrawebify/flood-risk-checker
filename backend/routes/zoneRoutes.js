const express = require("express");
const router = express.Router();

const Zone = require("../models/Zone");

// Get all flood zones
router.get("/zones", async (req, res) => {
  try {
    const zones = await Zone.find();
    res.json(zones);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

// Check user location
router.post("/check-location", async (req, res) => {
  try {

    const { lat, lng } = req.body;

    if (!lat || !lng) {
      return res.status(400).json({
        message: "Latitude and Longitude required"
      });
    }

    const zone = await Zone.findOne({
      geometry: {
        $geoWithin: {
          $geometry: {
            type: "Point",
            coordinates: [
              Number(lng),
              Number(lat)
            ]
          }
        }
      }
    });

    if (!zone) {
      return res.json({
        riskLevel: "none",
        message: "No flood zone found"
      });
    }

    res.json({
      riskLevel: zone.riskLevel,
      zoneName: zone.name,
      district: zone.district
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
});

module.exports = router;