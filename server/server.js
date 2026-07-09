const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

console.log("Loading auth routes...");
const authRoutes = require("./routes/auth");
console.log("Auth routes loaded successfully.");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/api/routes", (req, res) => {

  res.send("Auth Routes Loaded");

});

// Authentication Routes
app.post("/api/check", (req, res) => {
  res.json({
    message: "POST is working",
    body: req.body
  });
});

app.get("/api/test", (req, res) => {

  res.send("API Working");

});

// Connect MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// Test Route
app.get("/", (req, res) => {
  res.send("NEW WERSION WORKING");
}); 

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});