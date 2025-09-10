// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
const authRoutes = require("./routes/auth");  
const taskRoutes = require('./routes/tasks');

// Simple test route
app.get("/", (req, res) => {
  res.send("Task Manager API is running...");
});
app.use("/api/auth", authRoutes);
app.use('/api/tasks', taskRoutes);
// MongoDB connect
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
