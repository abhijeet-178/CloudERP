import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

//////////////////////////////////////////////////////
// LANDING PAGE COMPONENTS
//////////////////////////////////////////////////////

import Navbar
from "./components/Navbar";

import Hero
from "./components/Hero";

import Stats
from "./components/Stats";

import Features
from "./components/Features";

import DashboardPreview
from "./components/DashboardPreview";

import AISection
from "./components/AISection";

import CTA
from "./components/CTA";

import Footer
from "./components/Footer";

//////////////////////////////////////////////////////
// AUTH
//////////////////////////////////////////////////////

import Login
from "./components/auth/Login";

import Signup
from "./components/auth/Signup";

import ForgotPassword
from "./components/auth/ForgotPassword";

import ResetPassword
from "./components/auth/ResetPassword";

//////////////////////////////////////////////////////
// DASHBOARD
//////////////////////////////////////////////////////


import DashboardPage
from "./pages/dashboard/DashboardPage";
import DashboardLayout from "./components/layout/DashboardLayout";
import EmployeesPage from "./pages/employee/EmployeesPage";
import InventoryPage from "./pages/inventory/InventoryPage";
import PayrollPage from "./pages/payroll/PayrollPage";
import ReportsPage from "./pages/reports/ReportsPage";

//////////////////////////////////////////////////////
// ERP PAGES
//////////////////////////////////////////////////////


//////////////////////////////////////////////////////
// LANDING PAGE
//////////////////////////////////////////////////////

const LandingPage = () => {

  return (

    <main
    className="bg-slate-950 text-white overflow-hidden">

      <Navbar />

      <Hero />

      <Stats />

      <Features />

      <DashboardPreview />

      <AISection />

      <CTA />

      <Footer />

    </main>
  );
};

//////////////////////////////////////////////////////
// APP
//////////////////////////////////////////////////////

function App() {

  return (

    <BrowserRouter>

      <Routes>

        //////////////////////////////////////////////////
        // PUBLIC ROUTES
        //////////////////////////////////////////////////

        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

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

        //////////////////////////////////////////////////
        // DASHBOARD ROUTES
        //////////////////////////////////////////////////

        <Route
          element={<DashboardLayout />}
        >

          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

          <Route
            path="/employees"
            element={<EmployeesPage />}
          />

          <Route
            path="/inventory"
            element={<InventoryPage />}
          />

          <Route
            path="/payroll"
            element={<PayrollPage />}
          />

          <Route
            path="/reports"
            element={<ReportsPage />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;