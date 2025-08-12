require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authMiddleware = require("./middleware/auth");
const roleMiddleware = require("./middleware/role");

// Import routes
const userRoutes = require("./routes/users");
const adminRoutes = require("./routes/Admin");
const ownerCarRoutes = require("./routes/ownercars");
const bookingRoutes = require("./routes/bookings");
const carsRoutes = require("./routes/cars");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Routes
app.use("/api/users", userRoutes); // register/login + public user info

// Protected routes:
app.use("/api/admin", authMiddleware, roleMiddleware(["admin"]), adminRoutes);
app.use(
  "/api/owner/cars",
  authMiddleware,
  roleMiddleware(["owner"]),
  ownerCarRoutes
);
app.use(
  "/api/bookings",
  authMiddleware,
  roleMiddleware(["user"]),
  bookingRoutes
);
app.use("/api/cars", authMiddleware, roleMiddleware(["admin"]), carsRoutes);
// Example: a test route that requires auth but open for all roles
app.get("/api/profile", authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
