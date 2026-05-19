import {
  Card,
  CardContent,
} from "@/components/ui/card"

import { motion } from "framer-motion"

import {
  TrendingDown,
  Clock3,
  ShieldCheck,
  Zap,
} from "lucide-react"

const stats = [
  {
    value: "15-25%",
    label: "Inventory Cost Reduction",
    icon: TrendingDown,
  },
  {
    value: "60%",
    label: "Reporting Time Saved",
    icon: Clock3,
  },
  {
    value: "99.9%",
    label: "Platform Uptime",
    icon: ShieldCheck,
  },
  {
    value: "<300ms",
    label: "API Response Time",
    icon: Zap,
  },
]

const Stats = () => {
  return (
    <section className="relative overflow-hidden px-6 py-24 bg-[#020617]">

      {/* Background Glow */}
      <div className="absolute inset-0">

        <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full" />

        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-blue-500/10 blur-[120px] rounded-full" />

      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-white"
          >
            Trusted Performance
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{
              opacity: 1,
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            viewport={{ once: true }}
            className="mt-5 text-slate-400 max-w-2xl mx-auto text-lg"
          >
            Enterprise-grade infrastructure designed
            for performance, scalability and AI-driven
            operations.
          </motion.p>

        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">

          {stats.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
              >

                <Card className="group relative overflow-hidden border border-white/10 bg-white/5 backdrop-blur-2xl rounded-[28px] shadow-xl hover:shadow-cyan-500/10 transition-all duration-500 hover:-translate-y-2">

                  {/* Glow Hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10" />

                  <CardContent className="relative z-10 p-8">

                    {/* Icon */}
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/20 mb-6">

                      <Icon className="w-7 h-7 text-slate-950" />

                    </div>

                    {/* Value */}
                    <h3 className="text-5xl font-black bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent leading-none">

                      {item.value}

                    </h3>

                    {/* Label */}
                    <p className="mt-5 text-slate-400 leading-relaxed text-sm">

                      {item.label}

                    </p>

                    {/* Bottom Line */}
                    <div className="mt-8 h-[2px] w-full bg-gradient-to-r from-cyan-400/50 to-transparent rounded-full" />

                  </CardContent>

                </Card>

              </motion.div>
            )
          })}

        </div>

      </div>
    </section>
  )
}

export default Stats