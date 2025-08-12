const express = require("express");
const router = express.Router();
const Car = require("../models/Car");
// other imports...

// GET pending cars - must be above :id
router.get("/pending", async (req, res) => {
  try {
    const pendingCars = await Car.find({ isApproved: false });
    res.json(pendingCars);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});

// GET a single car by id
router.get("/:id", async (req, res) => {
  try {
    const car = await Car.findById(req.params.id).populate(
      "owner",
      "username role"
    );
    if (!car) return res.status(404).send("Car not found");
    res.send(car);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Export router at the end
module.exports = router;
