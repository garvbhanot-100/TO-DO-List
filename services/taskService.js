const Task = require("../models/Task");

// all database work is done here

const getTasks = (search) => {
  let filter = {};

  if (search) {
    // so that symbols like ( or * dont break the search
    const text = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.title = { $regex: text, $options: "i" };
  }

  return Task.find(filter).sort({ createdAt: -1 });
};

const getTaskById = (id) => {
  return Task.findById(id);
};

const createTask = (data) => {
  return Task.create(data);
};

const updateTask = (id, data) => {
  return Task.findByIdAndUpdate(id, data, {
    returnDocument: "after",
    runValidators: true,
  });
};

const deleteTask = (id) => {
  return Task.findByIdAndDelete(id);
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
