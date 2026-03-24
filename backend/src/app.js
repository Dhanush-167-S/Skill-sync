const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors");

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

const userRoutes = require("./routes/user.route");
const jobRoutes = require("./routes/job.route");

app.use("/api/v1/user", userRoutes);
app.use("/api/v1/job", jobRoutes);

module.exports = app;
