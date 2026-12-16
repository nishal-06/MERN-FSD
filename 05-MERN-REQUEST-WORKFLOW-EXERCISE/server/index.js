require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const { errorHandler } = require("./middleware/errorMiddleware");

const app = express();
app.use(express.json());
app.use(cookieParser());

app.get("/health", (req, res) =>
  res.json({ success: true, message: "Server is running" }));
app.use("/api/auth", require("./routes/authRoute"));
app.use("/api/requests", require("./routes/requestRoute"));
app.use((req, res) =>
  res.status(404).json({ success: false, message: "Route not found" }));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
connectDB().then(() =>
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`)));
