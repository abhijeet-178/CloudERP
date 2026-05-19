// src/components/CTA.tsx

import React from "react"
import { motion } from "framer-motion"

import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Globe2,
  Cpu,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const CTA: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#020817] px-6 py-28">

      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* GLOW EFFECTS */}
      <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_0_80px_rgba(6,182,212,0.08)]"
        >

          {/* INNER GLOW */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10" />

          {/* FLOATING ORBS */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-400/10 blur-[100px] rounded-full" />

          <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/10 blur-[100px] rounded-full" />

          <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-20">

            {/* TOP BADGE */}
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
                duration: 0.5,
              }}
              viewport={{ once: true }}
              className="flex justify-center"
            >

              <Badge className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-cyan-300 backdrop-blur-xl">
                <Sparkles className="mr-2 w-4 h-4" />
                AI Enterprise Transformation
              </Badge>

            </motion.div>

            {/* CONTENT */}
            <div className="mt-10 max-w-4xl mx-auto text-center">

              <motion.h2
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.1,
                  duration: 0.7,
                }}
                viewport={{ once: true }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight"
              >

                <span className="text-white">
                  Transform Enterprise
                </span>

                <br />

                <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                  Infrastructure At Scale
                </span>

              </motion.h2>

              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.2,
                  duration: 0.6,
                }}
                viewport={{ once: true }}
                className="mt-8 text-lg leading-8 text-slate-400 max-w-2xl mx-auto"
              >
                Deploy AI-powered ERP systems with predictive
                analytics, autonomous workflows, and enterprise-grade
                cloud orchestration engineered for modern businesses.
              </motion.p>

              {/* STATS */}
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
                  delay: 0.3,
                  duration: 0.6,
                }}
                viewport={{ once: true }}
                className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5"
              >

                {[
                  {
                    icon: Globe2,
                    value: "120+",
                    label: "Global Enterprises",
                  },
                  {
                    icon: Cpu,
                    value: "99.9%",
                    label: "Platform Uptime",
                  },
                  {
                    icon: ShieldCheck,
                    value: "AI",
                    label: "Automation Engine",
                  },
                ].map((item, index) => {
                  const Icon = item.icon

                  return (
                    <div
                      key={index}
                      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 hover:border-cyan-500/30 transition-all duration-300"
                    >

                      <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                        <Icon className="w-7 h-7 text-black" />
                      </div>

                      <h3 className="mt-5 text-4xl font-black text-white">
                        {item.value}
                      </h3>

                      <p className="mt-2 text-sm text-slate-400">
                        {item.label}
                      </p>
                    </div>
                  )
                })}

              </motion.div>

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
                className="mt-14 flex flex-col sm:flex-row justify-center gap-5"
              >

                <Button className="h-14 px-8 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-semibold text-base shadow-2xl shadow-cyan-500/30 hover:scale-105 transition-all duration-300">

                  Start Free Pilot

                  <ArrowRight className="ml-2 w-5 h-5" />

                </Button>

                <Button
                  variant="outline"
                  className="h-14 px-8 rounded-2xl border-white/10 bg-white/5 text-white hover:bg-white/10 backdrop-blur-xl transition-all duration-300"
                >
                  Schedule Live Demo
                </Button>

              </motion.div>

              {/* BOTTOM TEXT */}
              <motion.div
                initial={{
                  opacity: 0,
                }}
                whileInView={{
                  opacity: 1,
                }}
                transition={{
                  delay: 0.5,
                  duration: 0.6,
                }}
                viewport={{ once: true }}
                className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-500"
              >

                <ShieldCheck className="w-4 h-4 text-emerald-400" />

                Enterprise-grade security • AI-powered workflows • Cloud-native infrastructure

              </motion.div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTA