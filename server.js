import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware setup
app.use(
  cors({
    origin: "*", // Temporarily hardcode this to allow all origins
    credentials: true,
  })
);

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public")); // For avatars, etc. if needed later
app.use(cookieParser());

// Database connection
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server is running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MONGO db connection failed !!! ", err);
    process.exit(1);
  });

// API Routes
import apiRouter from "./src/api/routes/index.js";
app.use("/v1", apiRouter);

// Basic route for testing
app.get("/", (req, res) => {
  res.send("Jilebi API is running!");
});
