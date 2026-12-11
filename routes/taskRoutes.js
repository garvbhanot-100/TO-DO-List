const express = require("express");
const taskController = require("../controllers/taskController");

const router = express.Router();

router.get("/", taskController.getTasks);
router.post("/", taskController.createTask);
router.get("/:id", taskController.getTask);
router.put("/:id", taskController.updateTask);
router.patch("/:id/status", taskController.updateStatus);
router.delete("/:id", taskController.deleteTask);

module.exports = router;
