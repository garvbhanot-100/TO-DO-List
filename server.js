const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const taskRoutes = require("./routes/taskRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("To-Do List API is running");
});

app.use("/api/tasks", taskRoutes);

// if the request body is not proper JSON
app.use((error, req, res, next) => {
  res.status(error.status || 500).json({ message: "Invalid request" });
});

// first connect to database, then start the server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log("Server running on port " + PORT);
    });
  })
  .catch((error) => {
    console.log("MongoDB connection failed:", error.message);
  });
