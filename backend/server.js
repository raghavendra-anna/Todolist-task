const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const todoRoutes = require("./routes/todoRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ FIXED MongoDB Atlas connection (NO deprecated options)
mongoose
  .connect("mongodb+srv://sai:sai@cluster0.0pk4fel.mongodb.net/todoapp")
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/todos", todoRoutes);

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
