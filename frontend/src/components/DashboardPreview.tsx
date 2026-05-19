// src/components/DashboardPreview.tsx
import React from "react"
import { Card } from "@/components/ui/card"
import { TrendingUp, DollarSign, Users, ShoppingCart, Activity, LucideIcon } from "lucide-react"

interface MetricsBlock {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
}

const DashboardPreview: React.FC = () => {
  const analyticsData: number[] = [40, 72, 55, 88, 62, 95, 78]
  const weekdays: string[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

  const leftMetrics: MetricsBlock[] = [
    { title: "Aggregated Revenue", value: "$84.2M", change: "+18.2% vs Q3", icon: DollarSign },
    { title: "Active Operators", value: "24,310", change: "Global active sessions", icon: Users }
  ]

  const rightMetrics: MetricsBlock[] = [
    { title: "Inbound Pipeline Volume", value: "18.4K/s", change: "+12% network increase", icon: ShoppingCart },
    { title: "Infrastructure Stability", value: "99.998%", change: "Healthy operations status", icon: Activity }
  ]

  return (
    <section id="dashboard" className="px-4 sm:px-6 lg:px-8 py-24 bg-slate-950 border-y border-slate-900/50">
      <div className="max-w-7xl mx-auto space-y-16">
        
        <div className="text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Consolidated Command Center
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg">
            Maintain complete situational visibility with streaming system tracking parameters, multi-currency accounting ledgers, and global deployment monitors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Block */}
          <div className="lg:col-span-3 space-y-6 w-full">
            {leftMetrics.map((metric, i) => (
              <Card key={i} className="bg-slate-900/40 border border-slate-900 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{metric.title}</p>
                  <h3 className="text-3xl font-bold text-white tracking-tight mt-2">{metric.value}</h3>
                  <p className="text-xs text-cyan-400 mt-1 font-medium">{metric.change}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-cyan-500/5 flex items-center justify-center border border-cyan-500/10">
                  <metric.icon className="text-cyan-400 w-5 h-5" />
                </div>
              </Card>
            ))}
          </div>

          {/* Graphic Visualization Renderer Card */}
          <Card className="lg:col-span-6 bg-slate-900/40 border border-slate-900 rounded-2xl p-6 sm:p-8 flex flex-col justify-between w-full aspect-[4/3] min-h-[360px]">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">Transactional Velocities</h3>
                <p className="text-xs text-slate-500 mt-1">Real-time throughput calculations calculated globally</p>
              </div>
              <TrendingUp className="text-cyan-400 w-5 h-5" />
            </div>

            <div className="flex items-end justify-between gap-2 sm:gap-4 h-48 px-2">
              {analyticsData.map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <div 
                    className="w-full bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-md group-hover:from-blue-500 group-hover:to-cyan-300 transition-all duration-300 relative shadow-lg shadow-cyan-500/5"
                    style={{ height: `${val}%` }}
                  >
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] font-mono bg-slate-900 text-cyan-400 border border-slate-800 px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                      {val}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex justify-between mt-4 text-xs font-medium text-slate-500 px-1 border-t border-slate-900 pt-3">
              {weekdays.map((day, i) => <span key={i}>{day}</span>)}
            </div>
          </Card>

          {/* Right Block */}
          <div className="lg:col-span-3 space-y-6 w-full">
            {rightMetrics.map((metric, i) => (
              <Card key={i} className="bg-slate-900/40 border border-slate-900 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{metric.title}</p>
                  <h3 className="text-3xl font-bold text-white tracking-tight mt-2">{metric.value}</h3>
                  <p className="text-xs text-cyan-400 mt-1 font-medium">{metric.change}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-cyan-500/5 flex items-center justify-center border border-cyan-500/10">
                  <metric.icon className="text-cyan-400 w-5 h-5" />
                </div>
              </Card>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default DashboardPreview