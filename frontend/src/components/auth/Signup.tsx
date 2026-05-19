import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import API from "../../lib/axios"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  Loader2,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from "lucide-react"

const Signup = () => {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setLoading(true)

      await API.post("/auth/signup", formData)

      navigate("/login")
    } catch (error: any) {
      console.error(error)
      alert(error?.response?.data?.message || "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#07111f] text-white flex overflow-hidden relative">

      {/* Background Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[350px] h-[350px] bg-cyan-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-120px] right-[-100px] w-[350px] h-[350px] bg-blue-500/20 blur-[120px] rounded-full" />

      {/* LEFT SIDE */}
      <div className="w-full lg:w-[45%] flex items-center justify-center p-6 md:p-12 relative z-10">

        <div className="w-full max-w-md">

          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-lg shadow-lg shadow-cyan-500/30">
              A
            </div>

            <div>
              <h2 className="font-bold text-lg tracking-wide">
                Apex Systems
              </h2>

              <p className="text-sm text-slate-400">
                Employee Workspace
              </p>
            </div>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/10 text-cyan-300 text-xs font-medium mb-5">
              <Sparkles className="w-3 h-3" />
              Smart Workspace Setup
            </div>

            <h1 className="text-4xl font-bold leading-tight">
              Create Account 🚀
            </h1>

            <p className="text-slate-400 mt-3 text-sm leading-relaxed">
              Start managing your projects, teams, and workflows in one secure dashboard.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div className="space-y-2">
              <Label className="text-slate-300 text-sm">
                Full Name
              </Label>

              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />

                <Input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="h-12 pl-11 rounded-xl border border-slate-700 bg-slate-900/60 text-white placeholder:text-slate-500 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10 transition-all"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label className="text-slate-300 text-sm">
                Email Address
              </Label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />

                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  className="h-12 pl-11 rounded-xl border border-slate-700 bg-slate-900/60 text-white placeholder:text-slate-500 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label className="text-slate-300 text-sm">
                Password
              </Label>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />

                <Input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="h-12 pl-11 pr-11 rounded-xl border border-slate-700 bg-slate-900/60 text-white placeholder:text-slate-500 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10 transition-all"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-cyan-300 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Validation */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle2
                  className={`w-4 h-4 ${
                    formData.fullName
                      ? "text-cyan-400"
                      : "text-slate-600"
                  }`}
                />

                <span className="text-slate-400">
                  Full name added
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <CheckCircle2
                  className={`w-4 h-4 ${
                    formData.password.length >= 8
                      ? "text-cyan-400"
                      : "text-slate-600"
                  }`}
                />

                <span className="text-slate-400">
                  Password must be at least 8 characters
                </span>
              </div>
            </div>

            {/* Security Note */}
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              Secure encrypted registration
            </div>

            {/* Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-semibold transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Create Workspace
                  <ArrowRight className="ml-2 w-4 h-4" />
                </>
              )}
            </Button>
          </form>

          {/* Login Link */}
          <p className="mt-8 text-center text-sm text-slate-400">
            Already have an account?
            <Link
              to="/login"
              className="text-cyan-400 hover:text-cyan-300 ml-2 font-medium"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="hidden lg:flex lg:w-[55%] items-center justify-center relative overflow-hidden">

        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full" />

        {/* Grid Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

        {/* Main Card */}
        <div className="relative z-10 w-[88%] max-w-3xl">

          <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[32px] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">

            {/* Large Image */}
            <div className="overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                alt="Team Collaboration"
                className="w-full h-[560px] object-cover rounded-3xl hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Text Content */}
            <div className="mt-7 px-2">

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/10 text-cyan-300 text-xs font-medium">
                ✨ Modern Employee Workspace
              </div>

              <h2 className="text-3xl font-bold mt-5 leading-tight">
                Build your workspace with confidence
              </h2>

              <p className="text-slate-400 mt-3 leading-relaxed text-[15px]">
                Join your organization’s smart dashboard to manage employees,
                projects, analytics, and workflows with a modern and secure experience.
              </p>

              {/* Bottom Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8">

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <h3 className="text-2xl font-bold text-cyan-300">
                    24/7
                  </h3>

                  <p className="text-xs text-slate-400 mt-1">
                    Secure Access
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <h3 className="text-2xl font-bold text-cyan-300">
                    99.9%
                  </h3>

                  <p className="text-xs text-slate-400 mt-1">
                    Server Uptime
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <h3 className="text-2xl font-bold text-cyan-300">
                    10K+
                  </h3>

                  <p className="text-xs text-slate-400 mt-1">
                    Active Users
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup