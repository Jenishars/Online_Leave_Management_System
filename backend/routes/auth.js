const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Admin = require("../models/Admin");
const Employee = require("../models/Employee");

// ================= ADMIN LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    if (role === "admin") {
      const admin = await Admin.findOne({ email });
      if (!admin) {
        return res.status(401).json({ message: "Admin not found" });
      }

      if (admin.password !== password) {
        return res.status(401).json({ message: "Invalid password" });
      }

      return res.status(200).json({
        message: "Admin login successful"
      });
    }

    if (role === "employee") {
      const employee = await Employee.findOne({ email });
      if (!employee) {
        return res.status(401).json({ message: "Employee not found" });
      }

      if (employee.password !== password) {
        return res.status(401).json({ message: "Invalid password" });
      }

      return res.status(200).json({
        message: "Employee login successful"
      });
    }

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;