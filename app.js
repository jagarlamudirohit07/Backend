import express from "express";
import dotenv from "dotenv";
import connectDB from "./Config/db.js";
import authRoutes from "./Routes/authRoutes.js"
import cors from "cors";

dotenv.config();

connectDB();

const app = express();
// app.use(cors({
//   origin: "*",
//   credentials: true // ❌ not allowed with "*"
// }));

app.use(cors({
  origin: "http://localhost:5173", // your frontend URL
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true
}));

app.use(express.json());

app.use("/api/auth", authRoutes);

export default app;