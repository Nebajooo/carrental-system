// routes/admin.js
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const roleMiddleware = require("../middleware/role");
const User = require("../models/user");

// Get all owners waiting approval (admin only)
router.get(
  "/pending-owners",
  authMiddleware,
  roleMiddleware(["admin"]),
  async (req, res) => {
    try {
      const pendingOwners = await User.find({
        role: "owner",
        isApproved: false,
      });
      res.json(pendingOwners);
    } catch (error) {
      console.error(error);
      res.status(500).send("Server error");
    }
  }
);

// Approve or reject owner
router.post(
  "/approve-owner",
  authMiddleware,
  roleMiddleware(["admin"]),
  async (req, res) => {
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
  }
);

module.exports = router;
