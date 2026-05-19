import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Stats from "./components/Stats"
import Features from "./components/Features"
import DashboardPreview from "./components/DashboardPreview"
import AISection from "./components/AISection"
import CTA from "./components/CTA"
import Footer from "./components/Footer"

import Login from "./components/auth/Login"
import Signup from "./components/auth/Signup"
import ForgotPassword from "./components/auth/ForgotPassword"
import ResetPassword from "./components/auth/ResetPassword"

const LandingPage = () => {
  return (
    <main className="bg-slate-950 text-white overflow-hidden">

      <Navbar />

      <Hero />

      <Stats />

      <Features />

      <DashboardPreview />

      <AISection />

      <CTA />

      <Footer />

    </main>
  )
}

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Landing Page */}
        <Route
          path="/"
          element={<LandingPage />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Signup */}
        <Route
          path="/signup"
          element={<Signup />}
        />
        <Route
          path="/forgot"
          element={<ForgotPassword />}
        />
        <Route
          path="/reset-password/:token"
          element={<ResetPassword />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App