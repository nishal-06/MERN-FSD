

require("dotenv").config();

const express = require("express");

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const assetRoutes = require("./routes/assetRoutes");
const assetRequestRoutes = require("./routes/assetRequestRoutes");

const errorMiddleware = require("./middleware/middleware");

const app = express();

const PORT = process.env.PORT || 5000;


connectDB();


app.use(express.json());


app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server is running",
  });
});


app.use("/api/users", userRoutes);
app.use("/api/assets", assetRoutes);
app.use("/api/asset-requests", assetRequestRoutes);


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});


app.use(errorMiddleware);


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
