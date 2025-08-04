const authenticate = require("../middleware/auth");

router.post("/tasks", authenticate, async (req, res) => {
  const task = new Task({ ...req.body, userId: req.user.userId });
  await task.save();
  res.status(201).json(task);
});