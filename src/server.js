// src/server.js
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
dotenv.config(); // must be first
import cors from "cors";
import express from "express";
import connectDB from "./config/db.js";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "X-Requested-With",
      "Accept",
      "Origin",
      "Access-Control-Request-Method",
      "Access-Control-Request-Headers"
    ],
    exposedHeaders: ["Authorization"],
    credentials: false, // ⚠️ must be false when origin is "*"
  })
);



const PORT = process.env.PORT || 5000;

// Test .env loading
console.log("MONGO_URI:", process.env.MONGO_URI);

connectDB(); // connect to MongoDB

app.get("/", (req, res) => res.send("API is running"));


// Routes
app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
