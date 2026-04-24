const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { createTask, getTasks, updateTask, deleteTask, toggleStatus } = require("../controllers/taskController");

router.use(auth);
router.post("/", createTask);
router.get("/", getTasks);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.patch("/:id/toggle", toggleStatus);

module.exports = router;
