const express = require("express");
const router = express.Router();
const Directory = require("../models/Directory");

router.post("/", async (req, res) => {
  try {
    const directory = new Directory({ name: req.body.name });
    await directory.save();
    res.status(201).json(directory);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const directories = await Directory.find();
    res.json(directories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updated = await Directory.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Directory.findByIdAndDelete(req.params.id);
    res.json({ message: "Directory deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;