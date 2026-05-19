// src/components/Footer.tsx

import React from "react"

import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react"

interface FooterSection {
  title: string
  links: string[]
}

const Footer: React.FC = () => {
  const footerSections: FooterSection[] = [
    {
      title: "Platform",
      links: [
        "AI Analytics",
        "ERP Modules",
        "Cloud Infrastructure",
        "Security Center",
      ],
    },
    {
      title: "Company",
      links: [
        "About Us",
        "Leadership",
        "Careers",
        "Press Media",
      ],
    },
    {
      title: "Resources",
      links: [
        "Documentation",
        "Privacy Policy",
        "Terms & Conditions",
        "Support Center",
      ],
    },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#020817]">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(6,182,212,0.08),transparent_30%)]" />

      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-cyan-500/5 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 lg:py-20">

        {/* TOP SECTION */}
        <div className="grid lg:grid-cols-5 gap-14">

          {/* BRAND */}
          <div className="lg:col-span-2">

            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-xl shadow-cyan-500/20">
                <span className="text-black text-2xl font-black">
                  A
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-black text-white tracking-tight">
                  AMDOX ERP
                </h2>

                <p className="text-slate-400 text-sm">
                  AI Cloud Enterprise Platform
                </p>
              </div>
            </div>

            <p className="mt-6 text-slate-400 leading-8 max-w-md">
              Modern enterprise ERP infrastructure powered
              by AI automation, intelligent analytics,
              and scalable cloud-native architecture.
            </p>

            {/* CONTACT */}
            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3 text-slate-400">
                <Mail className="w-5 h-5 text-cyan-400" />

                <span>support@amdoxerp.com</span>
              </div>

              <div className="flex items-center gap-3 text-slate-400">
                <Phone className="w-5 h-5 text-cyan-400" />

                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-3 text-slate-400">
                <MapPin className="w-5 h-5 text-cyan-400" />

                <span>Lucknow, India</span>
              </div>

            </div>

            {/* SOCIAL ICONS */}
           
          </div>

          {/* FOOTER LINKS */}
          <div className="lg:col-span-3 grid sm:grid-cols-3 gap-10">

            {footerSections.map((section, index) => (
              <div key={index}>

                <h3 className="text-white font-bold text-lg mb-6">
                  {section.title}
                </h3>

                <ul className="space-y-4">

                  {section.links.map((link, i) => (
                    <li key={i}>
                      <a
                        href="#"
                        className="text-slate-400 hover:text-cyan-400 transition-colors duration-300"
                      >
                        {link}
                      </a>
                    </li>
                  ))}

                </ul>
              </div>
            ))}

          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col lg:flex-row items-center justify-between gap-6">

          <p className="text-slate-500 text-sm text-center lg:text-left">
            © {new Date().getFullYear()} AMDOX ERP.
            All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500">

            <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5">
              ISO 27001 Certified
            </span>

            <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5">
              SOC 2 Type II
            </span>

            <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5">
              GDPR Compliant
            </span>

          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer