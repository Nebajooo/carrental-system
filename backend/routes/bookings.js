// routes/bookings.js
const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const Car = require("../models/Car");
const authMiddleware = require("../middleware/auth");
const roleMiddleware = require("../middleware/role");
const nodemailer = require("nodemailer");

// Book car (user only)
router.post(
  "/bookcar",
  authMiddleware,
  roleMiddleware(["user"]),
  async (req, res) => {
    try {
      const { carId, bookedTimeSlots } = req.body;

      const car = await Car.findById(carId);
      if (!car || !car.isApproved)
        return res.status(400).send("Car not available");

      // Calculate total amount
      const fromDate = new Date(bookedTimeSlots.from);
      const toDate = new Date(bookedTimeSlots.to);
      const diffHours = Math.ceil((toDate - fromDate) / (1000 * 60 * 60));
      const totalAmount = diffHours * car.rentPerHour;

      const booking = new Booking({
        user: req.user.id,
        car: carId,
        bookedTimeSlots,
        totalAmount,
        status: "confirmed",
      });
      await booking.save();

      // Send email (using environment variables for email)
      const transporter = nodemailer.createTransport({
        service: "Gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: req.user.email,
        subject: "Booking Confirmation",
        text: `Hello ${req.user.username}, your booking for car ${
          car.name
        } is confirmed from ${fromDate.toLocaleString()} to ${toDate.toLocaleString()}. Total amount: $${totalAmount}. Thank you!`,
      };

      await transporter.sendMail(mailOptions);

      res.status(201).send("Booking successful, confirmation email sent");
    } catch (error) {
      console.error(error);
      res.status(500).send("Server error");
    }
  }
);

// Get all bookings for user
router.get(
  "/my-bookings",
  authMiddleware,
  roleMiddleware(["user"]),
  async (req, res) => {
    try {
      const bookings = await Booking.find({ user: req.user.id }).populate(
        "car"
      );
      res.json(bookings);
    } catch (error) {
      console.error(error);
      res.status(500).send("Server error");
    }
  }
);

module.exports = router;
