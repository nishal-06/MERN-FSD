require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const userRoute = require("./routes/userRoute");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Server is running" });
});

app.use("/api/users", userRoute);

// Unknown route -> JSON 404 (after all routes, before the error handler)
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Error middleware is registered AFTER all routes
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  connectDB();
});

module.exports = app;
