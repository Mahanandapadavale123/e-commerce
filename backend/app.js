import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./lib/db.js";

// Routes
import authRouter from "./routes/auth.route.js";
import categoryRouter from "./routes/category.route.js";
import subcatRouter from "./routes/subcat.route.js";
import collectionRouter from "./routes/collection.route.js";
import productRouter from "./routes/product.route.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/subcategories", subcatRouter);
app.use("/api/collections", collectionRouter);
app.use("/api/products", productRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});

export default app;