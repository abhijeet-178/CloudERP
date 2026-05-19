// src/components/Navbar.tsx

import { Button } from "@/components/ui/button"

import {
  Menu,
  LogOut,
  Sparkles,
  ChevronDown,
} from "lucide-react"

import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

const Navbar = () => {
  const navigate = useNavigate()

  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const storedUser = localStorage.getItem("user")

    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("token")

    setUser(null)

    window.location.href = "/login"
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#020817]/80 backdrop-blur-2xl">

      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.12),transparent_25%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-3 cursor-pointer group"
        >

          <div className="relative">

            <div className="absolute inset-0 bg-cyan-400 blur-xl opacity-40 rounded-2xl group-hover:opacity-70 transition-all duration-300" />

            <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-2xl shadow-cyan-500/20">
              <span className="text-black font-black text-lg">
                A
              </span>
            </div>
          </div>

          <div>
            <h1 className="text-xl font-black tracking-tight text-white">
              AMDOX ERP
            </h1>

            <p className="text-xs text-slate-400">
              AI Cloud Platform
            </p>
          </div>
        </div>

        {/* NAV LINKS */}
        <div className="hidden md:flex items-center gap-10">

          {[
            "Features",
            "Dashboard",
            "Pricing",
            "Contact",
          ].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors duration-300 group"
            >
              {item}

              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

        </div>

        {/* RIGHT SIDE */}
        <div className="hidden md:flex items-center gap-4">

          {!user ? (
            <>
              {/* LOGIN BUTTON */}
              <Button
                variant="outline"
                onClick={() => navigate("/login")}
                className="h-11 px-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl text-white hover:bg-white/10 hover:border-cyan-400/40 hover:text-cyan-300 transition-all duration-300 shadow-lg"
              >

                <Sparkles className="w-4 h-4 mr-2" />

                Login
              </Button>

              {/* GET STARTED */}
              <Button
                onClick={() => navigate("/signup")}
                className="h-11 px-7 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-bold shadow-2xl shadow-cyan-500/25 transition-all duration-300 hover:scale-105"
              >
                Get Started
              </Button>
            </>
          ) : (
            <div className="flex items-center gap-4">

              {/* USER CARD */}
              <div className="flex items-center gap-3 px-3 py-2 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-500/30 transition-all duration-300">

                {/* AVATAR */}
                <div className="relative">

                  <div className="absolute inset-0 rounded-full bg-cyan-400 blur-md opacity-40" />

                  <div className="relative w-11 h-11 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-black font-black shadow-lg shadow-cyan-500/30">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                </div>

                {/* USER INFO */}
                <div className="leading-tight">

                  <p className="text-sm font-semibold text-white">
                    {user.name}
                  </p>

                  <p className="text-xs text-slate-400">
                    {user.email}
                  </p>
                </div>

                <ChevronDown className="w-4 h-4 text-slate-500" />
              </div>

              {/* LOGOUT BUTTON */}
              <Button
                onClick={handleLogout}
                className="h-11 px-5 rounded-2xl border border-red-500/20 bg-red-500/10 hover:bg-red-500/20 text-red-300 hover:text-red-200 backdrop-blur-xl transition-all duration-300 shadow-lg"
              >

                <LogOut className="w-4 h-4 mr-2" />

                Logout
              </Button>

            </div>
          )}

        </div>

        {/* MOBILE MENU */}
        <button className="md:hidden text-white">
          <Menu className="w-6 h-6" />
        </button>

      </div>
    </nav>
  )
}

export default Navbar