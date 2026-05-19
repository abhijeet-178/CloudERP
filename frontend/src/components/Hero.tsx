import { motion } from "framer-motion"
import {
  ShieldCheck,
  Activity,
  Zap,
  BarChart3,
  Play,
  ArrowRight,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

const stats = [
  {
    icon: ShieldCheck,
    value: "99.9%",
    label: "Uptime SLA",
  },
  {
    icon: Activity,
    value: "2000+",
    label: "Concurrent Users",
  },
  {
    icon: Zap,
    value: "AI",
    label: "Forecast Engine",
  },
]

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#020817] px-6 pt-24 pb-20 lg:pt-32 lg:pb-28">

      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* GRADIENTS */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[140px] rounded-full" />

      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full" />

      {/* MAIN */}
      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-6 px-5 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 backdrop-blur-xl shadow-lg shadow-cyan-500/10">
              ✨ AI Powered Enterprise Platform
            </Badge>
          </motion.div>

          {/* HEADING */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight"
          >
            <span className="text-white">
              The Future
            </span>

            <br />

            <span className="text-white">
              Of
            </span>

            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              Enterprise ERP
            </span>
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.2,
              duration: 0.8,
            }}
            className="mt-8 text-slate-400 text-lg leading-8 max-w-2xl"
          >
            Unified finance, HR, analytics, automation,
            and AI workflows in one powerful cloud ecosystem
            built for modern enterprises and scalable SaaS infrastructure.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3,
              duration: 0.6,
            }}
            className="flex flex-wrap gap-5 mt-10"
          >

            <Button
              size="lg"
              className="h-14 px-8 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black text-base font-semibold shadow-2xl shadow-cyan-500/30 transition-all duration-300 hover:scale-105"
            >
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 rounded-2xl border-slate-700 bg-white/5 backdrop-blur-xl text-white hover:bg-white/10 hover:border-cyan-500/40 transition-all"
            >
              <Play className="mr-2 w-4 h-4" />
              Watch Demo
            </Button>

          </motion.div>

          {/* STATS */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.4,
              duration: 0.7,
            }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-14"
          >

            {stats.map((item, index) => {
              const Icon = item.icon

              return (
                <Card
                  key={index}
                  className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-6 shadow-xl hover:border-cyan-500/30 hover:shadow-cyan-500/10 transition-all duration-300"
                >

                  {/* Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">

                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                      <Icon className="w-6 h-6 text-black" />
                    </div>

                    <h3 className="mt-6 text-4xl font-black text-white">
                      {item.value}
                    </h3>

                    <p className="mt-2 text-slate-400 text-sm">
                      {item.label}
                    </p>

                  </div>
                </Card>
              )
            })}

          </motion.div>
        </div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
            y: 40,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="relative flex justify-center"
        >

          {/* FLOATING BLUR */}
          <div className="absolute -top-10 -right-10 w-44 h-44 bg-cyan-500/20 blur-[80px] rounded-full" />

          {/* MAIN CARD */}
          <Card className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-5 shadow-[0_0_60px_rgba(6,182,212,0.15)]">

            {/* Browser Top */}
            <div className="flex items-center gap-2 mb-5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>

            {/* IMAGE */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10">

              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
                alt="dashboard"
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#020817]/80 via-transparent to-transparent" />

              {/* Floating Analytics Card */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="absolute bottom-6 left-6 bg-slate-950/80 border border-white/10 backdrop-blur-xl rounded-2xl p-4 flex items-center gap-4 shadow-2xl"
              >

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                  <BarChart3 className="w-7 h-7 text-black" />
                </div>

                <div>
                  <p className="text-white font-bold text-lg">
                    +38% Growth
                  </p>

                  <p className="text-slate-400 text-sm">
                    Revenue Analytics
                  </p>
                </div>
              </motion.div>

              {/* Live Badge */}
              <div className="absolute top-5 right-5 px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/30 backdrop-blur-xl text-cyan-300 text-sm font-medium">
                Live Preview
              </div>
            </div>

            {/* Bottom Text */}
            <div className="mt-6 px-2">
              <h2 className="text-2xl font-bold text-white">
                Smart Analytics Dashboard
              </h2>

              <p className="text-slate-400 mt-2 leading-relaxed">
                Real-time enterprise insights powered by AI forecasting,
                automation, and cloud infrastructure.
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero