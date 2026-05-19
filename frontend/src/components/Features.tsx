// src/components/Features.jsx
import React from "react"
import { Card } from "@/components/ui/card"
import { FEATURE_MODULES, FeatureModule } from "../config/enterpriseData"

const Features: React.FC = () => {
  return (
    <section
      id="features"
      className="px-6 py-20 bg-gradient-to-b from-slate-950 to-slate-900"
    >
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Features that help you grow
          </h2>

          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Simple, fast and scalable modules designed for real-world ERP workflows.
          </p>
        </div>

        {/* GRID */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {FEATURE_MODULES.map((item: FeatureModule) => {
            const Icon = item.icon

            return (
              <Card
                key={item.id}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800
                hover:border-cyan-500/40 hover:shadow-lg transition-all duration-300"
              >
                {/* ICON */}
                <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-cyan-500/10 mb-4">
                  <Icon className="w-5 h-5 text-cyan-400" />
                </div>

                {/* TITLE */}
                <h3 className="text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </Card>
            )
          })}

        </div>
      </div>
    </section>
  )
}

export default Features