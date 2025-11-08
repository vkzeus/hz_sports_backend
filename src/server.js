// src/server.js
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
dotenv.config(); // must be first
import cors from "cors";
import express from "express";
import connectDB from "./config/db.js";

const app = express();

// CORS Configuration - More permissive for debugging
// Set CORS_ALLOW_ALL=true in .env to allow all origins (development only)
const allowAllOrigins = process.env.CORS_ALLOW_ALL === "true" && process.env.NODE_ENV !== "production";

const corsOptions = allowAllOrigins
  ? {
      // Simple config that allows all origins (for debugging)
      origin: true,
      credentials: true,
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
    }
  : {
      origin: function (origin, callback) {
        // Log the origin for debugging
        console.log("CORS Request from origin:", origin || "no origin");
        
        // Allow requests with no origin (like mobile apps, Postman, or same-origin)
        if (!origin) {
          return callback(null, true);
        }
        
        // Get allowed origins from environment or use defaults
        let allowedOrigins = [];
        
        if (process.env.FRONTEND_URL) {
          // Use environment variable if set
          allowedOrigins = process.env.FRONTEND_URL.split(",").map(url => url.trim());
        } else {
          // Default allowed origins for development
          allowedOrigins = [
            "http://localhost:3000",
            "http://localhost:5173",
            "http://localhost:5174",
            "http://localhost:8080",
            "http://127.0.0.1:3000",
            "http://127.0.0.1:5173",
            "http://127.0.0.1:5174",
            "http://127.0.0.1:8080"
          ];
        }
        
        // In development mode, be more permissive
        if (process.env.NODE_ENV !== "production") {
          // Allow any localhost or 127.0.0.1 origin in development
          if (origin.includes("localhost") || origin.includes("127.0.0.1")) {
            console.log("✅ CORS allowed (development):", origin);
            return callback(null, true);
          }
        }
        
        // Check if origin is in allowed list
        if (allowedOrigins.includes(origin)) {
          console.log("✅ CORS allowed:", origin);
          callback(null, true);
        } else {
          console.log("❌ CORS blocked:", origin);
          console.log("Allowed origins:", allowedOrigins);
          callback(new Error("Not allowed by CORS"));
        }
      },
      credentials: true,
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
      preflightContinue: false,
      optionsSuccessStatus: 204
    };

// Apply CORS middleware (handles all requests including OPTIONS preflight)
app.use(cors(corsOptions));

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
