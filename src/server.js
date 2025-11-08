// src/server.js
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
dotenv.config(); // must be first
import cors from "cors";
import express from "express";
import connectDB from "./config/db.js";

const app = express();
app.use(cors());

const PORT = process.env.PORT || 5000;
app.use(express.json());
// Test .env loading
console.log("MONGO_URI:", process.env.MONGO_URI);

connectDB(); // connect to MongoDB

app.get("/", (req, res) => res.send("API is running"));


// Routes
app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
