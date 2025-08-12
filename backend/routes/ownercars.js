// routes/ownerCars.js
const express = require("express");
const router = express.Router();
const Car = require("../models/Car");
const authMiddleware = require("../middleware/auth");
const roleMiddleware = require("../middleware/role");

// Add car (owner only)
router.post(
  "/",
  authMiddleware,
  roleMiddleware(["owner"]),
  async (req, res) => {
    try {
      const carData = req.body;
      carData.owner = req.user.id;
      carData.isApproved = false; // needs admin approval
      const car = new Car(carData);
      await car.save();
      res.status(201).send("Car added, waiting for approval");
    } catch (error) {
      console.error(error);
      res.status(500).send("Server error");
    }
  }
);

// Get cars for owner
router.get(
  "/my-cars",
  authMiddleware,
  roleMiddleware(["owner"]),
  async (req, res) => {
    try {
      const cars = await Car.find({ owner: req.user.id });
      res.json(cars);
    } catch (error) {
      console.error(error);
      res.status(500).send("Server error");
    }
  }
);

module.exports = router;
