import express from "express";
import dotenv from "dotenv";
import router from "./routes/auth.route.js";
import connectDB from "./lib/db.js";
import cookieParser from "cookie-parser";



dotenv.config();


const app = express();
app.use(express.json());

app.use("/api/auth", router);
app.use(cookieParser());





const PORT = process.env.PORT || 3000;
app.listen(PORT,  () => {
    console.log(`Server is running on port ${PORT}`);
    
    connectDB();
});



export default app;