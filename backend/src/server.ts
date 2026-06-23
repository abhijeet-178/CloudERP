import express from 'express';
import 'dotenv/config';
import http from 'http';
import authRoutes from './routes/auth.route';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import JournalRouter from './routes/journal.route';
import ReportRouter from './routes/report.route';
import DashboardRouter from './routes/dashboard.route';
import approvalRouter from './routes/approval.route';
import notificationRouter from './routes/notification.route';
import inventoryRouter from './routes/inventory.route';
import ExportRouter from './routes/export.route';
import AnalyticsRouter from './routes/analytics.route';
import { initSocket } from './socket/socket';

// 1. Load environment variables

const app = express();

app.use(cors({
    origin: ["http://localhost:5173"],
    credentials: true,
}));

// 2. Body Parser Middleware - MUST come before routes
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cookieParser());

const server =
  http.createServer(app);

////////////////////////////////////////////////////
// SOCKET INIT
////////////////////////////////////////////////////

initSocket(server);
// If you want it specifically on 5001, you can set it here 
// or ensure PORT=5001 is in your .env file.
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("Server is ready!");
});
app.use("/api/auth", authRoutes);
app.use( "/api/finance/journal",JournalRouter)
app.use(
  "/api/reports",
  ReportRouter
);
app.use(
  "/api/dashboard",
  DashboardRouter
);

app.use(
  "/api/approvals",
  approvalRouter
);

app.use(
  "/api/notifications",
  notificationRouter
);

app.use(
  "/api/inventory",
  inventoryRouter

);
app.use(
  "/api/reports",
  ReportRouter
);

app.use(
  "/api/export",
  ExportRouter
);

app.use(
  "/api/analytics",
  AnalyticsRouter
);

// 6. Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

console.log("After listen");