const express = require("express");
const router = express.Router();
const { getAllTasks, createTask, getTask, upadateTask, DeleteTask } = require("../controllers/tasks")

router.route("/").get(getAllTasks).post(createTask);
router.route("/:id").get(getTask).patch(upadateTask).delete(DeleteTask)

//OR if we do not want to use Chaining then
// router.get("/", (getAllTasks))
// router.post("/", (createTask))
// router.get("/:id", (getTask))
// router.patch("/:id", (updateTask))
// router.delete("/:id", (DeleteTask))

module.exports = router;