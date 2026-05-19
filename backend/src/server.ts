import express from 'express';
import 'dotenv/config';
import authRoutes from './routes/auth.route';
import cookieParser from 'cookie-parser';
import cors from 'cors';

// 1. Load environment variables

const app = express();

app.use( cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  }) );

// 2. Body Parser Middleware - MUST come before routes
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cookieParser());


// If you want it specifically on 5001, you can set it here 
// or ensure PORT=5001 is in your .env file.
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("Server is ready!");
});
app.use("/api/auth", authRoutes);

// 6. Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});