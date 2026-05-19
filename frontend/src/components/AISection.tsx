// src/components/AISection.tsx

import React from "react"
import { motion } from "framer-motion"

import {
  BrainCircuit,
  Workflow,
  Bot,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Cpu,
  Activity,
  DatabaseZap,
  LucideIcon,
  CheckCircle2,
  TrendingUp,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface AICapability {
  title: string
  desc: string
  icon: LucideIcon
}

const AISection: React.FC = () => {
  const capabilities: AICapability[] = [
    {
      title: "Predictive Analytics Engine",
      desc: "AI-driven forecasting pipelines for finance, HR, operations, and inventory optimization.",
      icon: BrainCircuit,
    },
    {
      title: "Workflow Intelligence",
      desc: "Automated routing systems with adaptive enterprise execution layers.",
      icon: Workflow,
    },
    {
      title: "AI Agent Operations",
      desc: "Natural-language AI agents capable of enterprise-wide orchestration.",
      icon: Bot,
    },
  ]

  const miniStats = [
    {
      icon: Activity,
      value: "60%",
      label: "Manual Work Reduced",
    },
    {
      icon: DatabaseZap,
      value: "15-25%",
      label: "Efficiency Increase",
    },
  ]

  return (
    <section
      id="ai-automation"
      className="relative overflow-hidden bg-[#020617] py-24 lg:py-32 px-6"
    >
      {/* GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:70px_70px]" />

      {/* GLOW EFFECTS */}
      <div className="absolute top-[-150px] left-[-100px] w-[500px] h-[500px] bg-cyan-500/20 blur-[140px] rounded-full" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[500px] h-[500px] bg-blue-500/20 blur-[140px] rounded-full" />

      {/* MAIN CONTAINER */}
      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-center">
        
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:col-span-7"
        >
          {/* BADGE */}
          <Badge className="mb-6 px-5 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 shadow-lg shadow-cyan-500/10 backdrop-blur-xl">
            ✨ AI Powered Automation
          </Badge>

          {/* HEADING */}
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-[1.05] tracking-tight">
            <span className="text-white">
              Enterprise
            </span>

            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              Intelligence
            </span>

            <br />

            <span className="text-white">
              Infrastructure
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-8 max-w-2xl text-slate-400 text-lg leading-8">
            Transform enterprise operations using AI-driven
            workflows, predictive analytics, neural automation,
            and scalable cloud-native intelligence systems.
          </p>

          {/* FEATURE CARDS */}
          <div className="mt-12 space-y-5">
            {capabilities.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{
                  opacity: 0,
                  x: -40,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: idx * 0.15,
                  duration: 0.6,
                }}
                viewport={{ once: true }}
              >
                <Card className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-6 hover:border-cyan-400/30 transition-all duration-500 hover:translate-x-2 hover:shadow-2xl hover:shadow-cyan-500/10">
                  
                  {/* HOVER GLOW */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-cyan-500/5 to-blue-500/5" />

                  <div className="relative z-10 flex gap-5 items-start">
                    
                    {/* ICON */}
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/20 shrink-0">
                      <item.icon className="w-6 h-6 text-black" />
                    </div>

                    {/* TEXT */}
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-slate-400 leading-relaxed">
                        {item.desc}
                      </p>

                      <div className="mt-4 flex items-center gap-2 text-sm text-cyan-300">
                        <CheckCircle2 className="w-4 h-4" />
                        AI optimized execution layer
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* BUTTONS */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.4,
              duration: 0.6,
            }}
            viewport={{ once: true }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button className="h-14 px-8 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-bold text-base shadow-2xl shadow-cyan-500/20 hover:scale-105 transition-all duration-300">
              Explore AI Platform
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <Button
              variant="outline"
              className="h-14 px-8 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 text-white backdrop-blur-xl"
            >
              View Architecture
            </Button>
          </motion.div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{ once: true }}
          className="lg:col-span-5 space-y-6"
        >
          {/* MAIN CARD */}
          <Card className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-[0_0_60px_rgba(6,182,212,0.15)]">
            
            {/* GLOW */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 blur-[90px] rounded-full" />

            {/* HEADER */}
            <div className="relative z-10 flex items-start justify-between">
              <div>
                <p className="uppercase tracking-[0.25em] text-xs text-slate-500 font-semibold">
                  AI Precision Score
                </p>

                <h3 className="mt-3 text-6xl font-black text-white">
                  96.08%
                </h3>

                <div className="mt-4 flex items-center gap-2 text-emerald-400 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  +18.2% AI efficiency growth
                </div>
              </div>

              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-2xl shadow-cyan-500/30">
                <Sparkles className="w-10 h-10 text-black" />
              </div>
            </div>

            {/* PROGRESS */}
            <div className="mt-8">
              <div className="w-full h-3 overflow-hidden rounded-full border border-white/10 bg-slate-900">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "96%" }}
                  transition={{
                    duration: 1.8,
                    ease: "easeOut",
                  }}
                  viewport={{ once: true }}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500"
                />
              </div>

              <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Enterprise validated AI inference architecture
              </div>
            </div>

            {/* LIVE AI BOX */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute bottom-6 right-6 rounded-2xl border border-white/10 bg-slate-950/80 backdrop-blur-xl px-4 py-3 flex items-center gap-3 shadow-2xl"
            >
             
            </motion.div>
          </Card>

          {/* MINI STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {miniStats.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: index * 0.15,
                    duration: 0.6,
                  }}
                  viewport={{ once: true }}
                >
                  <Card className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-6 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-500">
                    
                    {/* GLOW */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-cyan-500/5 to-blue-500/5" />

                    <div className="relative z-10">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                        <Icon className="w-6 h-6 text-black" />
                      </div>

                      <h4 className="mt-5 text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                        {item.value}
                      </h4>

                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {item.label}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AISection