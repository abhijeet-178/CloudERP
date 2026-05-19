import { useState } from "react"
import { Link } from "react-router-dom"
import API from "../../lib/axios"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Loader2,
  ShieldCheck,
} from "lucide-react"

const Login = () => {
  const [showPassword, setShowPassword] =
    useState(false)

  const [loading, setLoading] =
    useState(false)

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault()

    try {
      setLoading(true)

      // Login API
      const response = await API.post(
        "/auth/login",
        formData
      )

      // Extract user from backend
      const user = response.data.user

      // Save user to localStorage
      localStorage.setItem(
        "user",
        JSON.stringify(user)
      )

      // Save token
      localStorage.setItem(
        "token",
        response.data.token
      )

      // Redirect
      window.location.href = "/"

    } catch (error: any) {
      console.error(error)

      alert(
        error?.response?.data?.message ||
        "Login failed"
      )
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
                Employee Portal
              </p>
            </div>

          </div>

          {/* Heading */}
          <div className="mb-8">

            <h1 className="text-4xl font-bold leading-tight">
              Welcome Back 👋
            </h1>

            <p className="text-slate-400 mt-3 text-sm leading-relaxed">
              Login to continue managing your workspace and dashboard.
            </p>

          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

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

              <div className="flex items-center justify-between">

                <Label className="text-slate-300 text-sm">
                  Password
                </Label>

                <Link
                  to="/forgot"
                  className="text-xs text-cyan-400 hover:text-cyan-300"
                >
                  Forgot Password?
                </Link>

              </div>

              <div className="relative">

                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />

                <Input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="h-12 pl-11 pr-11 rounded-xl border border-slate-700 bg-slate-900/60 text-white placeholder:text-slate-500 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10 transition-all"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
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

            {/* Security */}
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">

              <ShieldCheck className="w-4 h-4 text-cyan-400" />

              Secure encrypted authentication

            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-semibold transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Login to Dashboard
                  <ArrowRight className="ml-2 w-4 h-4" />
                </>
              )}
            </Button>

          </form>

          {/* Signup */}
          <p className="mt-8 text-center text-sm text-slate-400">

            Don&apos;t have an account?

            <Link
              to="/signup"
              className="text-cyan-400 hover:text-cyan-300 ml-2 font-medium"
            >
              Create Account
            </Link>

          </p>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="hidden lg:flex lg:w-[55%] items-center justify-center relative overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10" />

        <div className="relative z-10 w-[80%] max-w-2xl">

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl">

            <div className="overflow-hidden rounded-2xl">

              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop"
                alt="Login Workspace"
                className="w-full h-[420px] object-cover rounded-2xl hover:scale-105 transition-transform duration-700"
              />

            </div>

            <div className="mt-6">

              <h2 className="text-2xl font-bold text-white">
                Smart Workspace Access
              </h2>

              <p className="text-slate-400 mt-2 leading-relaxed">
                Securely manage your projects, employee workflows, and cloud operations from one modern dashboard.
              </p>

            </div>

          </div>

        </div>

      </div>
    </div>
  )
}

export default Login