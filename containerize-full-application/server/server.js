const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const User = require("./user");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URL =
  process.env.MONGO_URL || "mongodb://127.0.0.1:27017/dockerize_db";

app.use(cors());
app.use(express.json());

// Get all users
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json({
      message: "Users fetched successfully",
      data: users,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// Create a user
app.post("/api/users", async (req, res) => {
  try {
    const { name, age } = req.body || {};
    const user = new User({ name, age });
    const result = await user.save();

    res.status(201).json({
      message: "User created successfully",
      data: result,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: "Enter a name and a numeric age" });
    }

    res.status(500).json({ error: "Failed to create user" });
  }
});

// Update a user by ID
app.put("/api/users/:id", async (req, res) => {
  const { id } = req.params;
  const { name, age } = req.body || {};

  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ error: "Invalid user ID" });
  }

  if (typeof name !== "string" || !name.trim() || !Number.isFinite(age)) {
    return res.status(400).json({ error: "Enter a name and a numeric age" });
  }

  try {
    const user = await User.findByIdAndUpdate(
      id,
      { $set: { name: name.trim(), age } },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({
      message: "User updated successfully",
      data: user,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to update user" });
  }
});

// Start the server after MongoDB connects
mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err.message);
    process.exit(1);
  });