require("dotenv").config(); 
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userRoutes = require("./routes/user");
const taskRoutes = require("./routes/task");
const directoryRoutes = require("./routes/directory");
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log(" MongoDB connected"))
.catch((err) => console.error(" MongoDB connection error:", err));

app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/directories", directoryRoutes);

app.get("/", (req, res) => {
  res.send(" Server is running...");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(' Server running on port ${PORT}'));