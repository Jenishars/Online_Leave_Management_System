const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// ✅ Middleware
app.use(express.json());
app.use(cors());

// ✅ Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/leave", require("./routes/leave"));
app.use("/api/employee", require("./routes/employee")); // ✅ ADD THIS LINE


// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


// ✅ Test Route
app.get("/", (req, res) => {
  res.send("Backend is running");
});


// ✅ Server Start
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});