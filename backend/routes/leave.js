const express = require("express");
const router = express.Router();
const Leave = require("../models/Leave");


// Apply Leave
router.post("/apply", async (req, res) => {
  try {
    const { employeeId, leaveType, fromDate, toDate, reason } = req.body;

    const leave = new Leave({
      employeeId,
      leaveType,
      fromDate,
      toDate,
      reason,
      status: "Pending"
    });

    await leave.save();

    res.status(201).json({
      success: true,
      message: "Leave applied successfully"
    });

  } catch (error) {
    console.log(error);   
    res.status(500).json({
      success: false,
      message: "Error applying leave"
    });
  }
});

// Update leave status (Admin)
router.put("/status/:id", async (req, res) => {
  try {

    const { status } = req.body;

    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status },
      { returnDocument: "after" }
    );

    res.json({
      success: true,
      message: "Leave status updated",
      leave
    });

  } catch (error) {
    res.status(500).json({
      message: "Error updating status"
    });
  }
});


// Get Leaves of Logged-in Employee

router.get("/employee/:id", async (req, res) => {
  try {

    const leaves = await Leave.find({
      employeeId: req.params.id
    }).sort({ fromDate: -1 });

    res.json(leaves);

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
});

router.get("/", async (req, res) => {
  try {

    const leaves = await Leave.find()
      .populate("employeeId", "name")
      .sort({ createdAt: -1 });

    res.json(leaves);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching leaves"
    });
  }
});
module.exports = router;