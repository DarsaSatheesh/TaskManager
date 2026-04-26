const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/taskmanager")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Schema
const Task = mongoose.model("Task", {
  title: String,
  completed: { type: Boolean, default: false },
  priority: { type: String, default: "Low" }
});

// ROUTES

// GET
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// POST
app.post("/tasks", async (req, res) => {
  const task = new Task({
    title: req.body.title,
    priority: req.body.priority,
    completed: false
  });
  await task.save();
  res.json(task);
});

// PUT
app.put("/tasks/:id", async (req, res) => {
  const updated = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE
app.delete("/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));