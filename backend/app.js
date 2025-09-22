require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Routes
const returnRoutes = require("./Routes/ReturnRoutes");

const app = express();

// Middleware
app.use(cors());

// Parse JSON and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // <- Needed for form data

// Routes
app.use("/returns", returnRoutes);

// MongoDB connection
const MONGO_URI = process.env.MONGODB_URI;
console.log("Mongo URI:", MONGO_URI); // debug

mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log(" Connected to MongoDB");
    // Start server only after DB connected
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("DB connection error:", err));
