const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const storage = require("./src/storage");

const MONGO_URI = process.env.MONGO_URI;

// MongoDB connection
mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

const app = express();
app.use(cors());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Serve a tiny index for quick info (optional)
app.get("/", (req, res) => {
  res.type("text").send("Exercise Tracker API - /api/users");
});

// Create a new user
app.post("/api/users", async (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: "username required" });
  try {
    const user = await storage.createUser(username);
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "server error" });
  }
});

// Get all users
app.get("/api/users", async (req, res) => {
  try {
    const users = await storage.getUsers();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "server error" });
  }
});

// Add exercise
app.post("/api/users/:_id/exercises", async (req, res) => {
  const { _id } = req.params;
  const { description, duration, date } = req.body;
  if (!description || !duration)
    return res.status(400).json({ error: "description and duration required" });
  try {
    const added = await storage.addExerciseToUser(_id, {
      description,
      duration,
      date,
    });
    if (!added) return res.status(404).json({ error: "user not found" });
    res.json(added);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "server error" });
  }
});

// Get user logs
app.get("/api/users/:_id/logs", async (req, res) => {
  const { _id } = req.params;
  const { from, to, limit } = req.query;
  try {
    const logs = await storage.getUserLogs(_id, { from, to, limit });
    if (!logs) return res.status(404).json({ error: "user not found" });
    res.json(logs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "server error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
