// ===============================
// IMPORT CONFIG FIRST
// ===============================
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });

// ===============================
// IMPORT DEPENDENCIES
// ===============================
import express from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import connectDB from "./config/db.js";

// ===============================
// IMPORT ROUTES
// ===============================
import authRoutes from "./routes/authRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import offerRoutes from "./routes/offerRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

// ===============================
// DATABASE CONNECTION
// ===============================
connectDB();

// ===============================
// EXPRESS APP
// ===============================
const app = express();

// ===============================
// MIDDLEWARE
// ===============================
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://client-xi-two-60.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Postman/server-to-server requests
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

// ===============================
// TEST ROUTE
// ===============================
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Laundry Management System API Running...",
  });
});

// ===============================
// API ROUTES
// ===============================
app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/offers", offerRoutes);
app.use("/api/contact", contactRoutes);  // ✅ Contact routes added
app.use("/api/admin", adminRoutes);

// ===============================
// ERROR HANDLING
// ===============================
app.use(notFound);
app.use(errorHandler);

// ===============================
// START SERVER
// ===============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});