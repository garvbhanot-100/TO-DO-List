const mongoose = require("mongoose");
const taskService = require("../services/taskService");

// send proper message depending on the type of error
const sendError = (res, error) => {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: error.message });
  }
  console.log(error);
  res.status(500).json({ message: "Something went wrong" });
};

const getTasks = async (req, res) => {
  try {
    const search = req.query.search ? String(req.query.search) : "";
    const tasks = await taskService.getTasks(search);
    res.json(tasks);
  } catch (error) {
    sendError(res, error);
  }
};

const getTask = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    const task = await taskService.getTaskById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json(task);
  } catch (error) {
    sendError(res, error);
  }
};

const createTask = async (req, res) => {
  try {
    const { title, description } = req.body || {};
    const task = await taskService.createTask({ title, description });
    res.status(201).json(task);
  } catch (error) {
    sendError(res, error);
  }
};

const updateTask = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    const { title, description } = req.body || {};
    const data = {};
    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;

    const task = await taskService.updateTask(req.params.id, data);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json(task);
  } catch (error) {
    sendError(res, error);
  }
};

const updateStatus = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    const { status } = req.body || {};
    if (status !== "pending" && status !== "completed") {
      return res.status(400).json({ message: "Status must be pending or completed" });
    }

    const task = await taskService.updateTask(req.params.id, { status });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json(task);
  } catch (error) {
    sendError(res, error);
  }
};

const deleteTask = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    const task = await taskService.deleteTask(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json({ message: "Task deleted" });
  } catch (error) {
    sendError(res, error);
  }
};

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  updateStatus,
  deleteTask,
};
