// routes/users.js
const express = require("express");
const router = express.Router();
const User = require("../models/user");
const jwt = require("jsonwebtoken");

// Register
router.post("/register", async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    if (!["user", "owner"].includes(role)) {
      return res.status(400).send("Invalid role");
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).send("Email already in use");

    const user = new User({
      username,
      email,
      password,
      role,
      isApproved: role === "owner" ? false : true, // users auto approved, owners need admin approval
    });

    await user.save();

    return res
      .status(201)
      .send("Registration successful, wait for approval if owner");
  } catch (error) {
    console.error(error);
    return res.status(500).send("Server error");
  }
});
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).send("Invalid credentials");

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).send("Invalid credentials");

    if (user.role === "owner" && !user.isApproved) {
      return res.status(403).send("Owner account not yet approved");
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        isApproved: user.isApproved,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});

router.post("/create-admin", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if admin already exists
    const existingAdmin = await User.findOne({ role: "admin" });
    if (existingAdmin) {
      return res.status(400).send("Admin already exists");
    }

    const admin = new User({
      username,
      email,
      password,
      role: "admin",
      isApproved: true,
    });

    await admin.save();

    res.status(201).send("Admin user created");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});

router.post("/approve-owner", async (req, res) => {
  try {
    const { ownerId, approve } = req.body;

    const owner = await User.findById(ownerId);
    if (!owner || owner.role !== "owner")
      return res.status(404).send("Owner not found");

    owner.isApproved = approve;
    await owner.save();

    res.send(`Owner ${approve ? "approved" : "rejected"}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});
router.get("/pending-owners", async (req, res) => {
  try {
    const pendingOwners = await User.find({ role: "owner", isApproved: false });
    res.json(pendingOwners);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});

module.exports = router;
