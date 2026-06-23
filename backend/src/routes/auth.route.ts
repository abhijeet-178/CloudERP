import { Router } from "express";
import { signUp, login, logout, getAuthUser, forgotPassword, resetPassword } from "../controllers/auth.controller"; // Adjust path as needed
import { createJournalEntry } from "../controllers/finance/journal.controller";

const authRoutes: Router = Router();


// Auth Endpoints
authRoutes.post("/signup", signUp);
authRoutes.post("/login", login);
authRoutes.post("/logout", logout);
authRoutes.post("/forgot-password", forgotPassword)
authRoutes.post("/reset-password/:token", resetPassword)

// Optional: Get current authenticated user
authRoutes.get("/me", getAuthUser);

export default authRoutes;