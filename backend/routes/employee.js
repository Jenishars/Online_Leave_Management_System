const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const Employee = require("../models/Employee");


// =======================
// REGISTER EMPLOYEE
// =======================
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if employee already exists
    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({ message: "Employee already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new employee
    const newEmployee = new Employee({
      name,
      email,
      password: hashedPassword,
    });

    await newEmployee.save();

    res.status(201).json({
      success: true,
      message: "Employee registered successfully",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});


// =======================
// EMPLOYEE LOGIN
// =======================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if employee exists
    const employee = await Employee.findOne({ email });
    if (!employee) {
      return res.status(400).json({ message: "Employee not found" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, employee.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      employee: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
      },
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;