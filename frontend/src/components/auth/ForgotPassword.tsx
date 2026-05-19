// frontend/src/pages/auth/ForgotPassword.tsx

import { useState } from "react"
import API from "../../lib/axios"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import {
  Mail,
  ArrowLeft,
  Loader2,
  ShieldCheck,
} from "lucide-react"

import { Link } from "react-router-dom"

const ForgotPassword = () => {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setLoading(true)

      await API.post("/auth/forgot-password", {
        email,
      })

      setSuccess(true)
    } catch (error: any) {
      console.log(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-6 relative overflow-hidden text-white">

      {/* Background Glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/20 blur-[140px] rounded-full" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/20 blur-[160px] rounded-full" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-md bg-white/[0.04] border border-white/10 backdrop-blur-2xl rounded-3xl p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">

        {/* Icon */}
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.35)]">
          <ShieldCheck className="w-7 h-7 text-white" />
        </div>

        {/* Header */}
        <div className="mt-6">
          <h1 className="text-3xl font-bold tracking-tight">
            Forgot Password
          </h1>

          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Enter your email address and we’ll send you
            a password reset link.
          </p>
        </div>

        {/* Success */}
        {success ? (
          <div className="mt-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-300">
            Password reset link sent successfully.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-widest text-slate-400">
                Email Address
              </Label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />

                <Input
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  className="pl-11 h-12 rounded-2xl bg-white/[0.03] border-white/10 focus:border-cyan-400/40 focus:ring-4 focus:ring-cyan-400/10 text-white placeholder:text-slate-600"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 hover:opacity-90 text-white font-semibold transition-all duration-300"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                "Send Reset Link"
              )}
            </Button>
          </form>
        )}

        {/* Back */}
        <Link
          to="/login"
          className="mt-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to login
        </Link>
      </div>
    </div>
  )
}

export default ForgotPassword