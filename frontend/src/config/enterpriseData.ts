// src/config/enterpriseData.ts
import React from "react"
import { 
  Brain, BarChart3, Users, Workflow, Database, ShieldCheck,
  LucideIcon 
} from "lucide-react"

export interface FeatureModule {
  id: string;
  title: string;
  desc: string;
  icon: LucideIcon;
}

export interface OperationalStat {
  id: string;
  value: string;
  label: string;
}

export const FEATURE_MODULES: FeatureModule[] = [
  {
    id: "feat-ai-forecasting",
    title: "AI Forecasting",
    desc: "Predict regional demand variations with intelligent, self-learning ML infrastructure models.",
    icon: Brain
  },
  {
    id: "feat-adv-analytics",
    title: "Advanced Analytics",
    desc: "Real-time, aggregate multi-tenant business intelligence dashboards across all operating hubs.",
    icon: BarChart3
  },
  {
    id: "feat-hr-payroll",
    title: "HR & Global Payroll",
    desc: "Automate cross-border employee lifecycle management compliance pipelines smoothly.",
    icon: Users
  },
  {
    id: "feat-workflow-automation",
    title: "Workflow Automation",
    desc: "Mitigate operational bottlenecks and minimize critical multi-tier sign-off approval cycles.",
    icon: Workflow
  },
  {
    id: "feat-enterprise-db",
    title: "Enterprise Infrastructure",
    desc: "High-availability, single-tenant isolated secure relational multi-region storage systems.",
    icon: Database
  },
  {
    id: "feat-enterprise-security",
    title: "Enterprise Governance",
    desc: "Fully operationalized continuous compliance mechanisms supporting SOC2, GDPR, and fine-grained RBAC.",
    icon: ShieldCheck
  }
];

export const OPERATIONAL_STATS: OperationalStat[] = [
  { id: "stat-inventory", value: "15-25%", label: "Inventory Overhead Reduction" },
  { id: "stat-reporting", value: "60%", label: "Automated Reporting Efficiency" },
  { id: "stat-uptime", value: "99.99%", label: "Guaranteed Operational Uptime SLA" },
  { id: "stat-latency", value: "<300ms", label: "Global Edge API Transmissions" }
];