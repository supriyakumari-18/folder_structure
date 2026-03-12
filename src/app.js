const express = require("express");
const authRoutes = require("./routes/auth_routes");
const studentRoutes = require("./routes/student_routes");
const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api", studentRoutes);
module.exports = app;