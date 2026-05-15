"use client"

import { motion } from "framer-motion"
import { ShieldCheck, Zap, Users, BookOpen, BarChart3, Clock } from "lucide-react"

export default function FeaturesPage() {
  const features = [
    { icon: Zap, title: "Lightning Fast Performance", desc: "Built on Next.js 16 Turbopack for millisecond response times." },
    { icon: ShieldCheck, title: "Bank-Grade Security", desc: "Enterprise Row Level Security ensures your data is always safe." },
    { icon: Users, title: "Role-Based Access", desc: "Distinct, highly secure portals customized for Admins and Students." },
    { icon: BookOpen, title: "Interactive Testing", desc: "Secure PDF uploads, automated grading, and rich analytical reports." },
    { icon: BarChart3, title: "Advanced Analytics", desc: "Track student performance and attendance with beautiful charts." },
    { icon: Clock, title: "Real-time Scheduling", desc: "Manage classes and exams with instant calendar synchronization." },
  ]

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen perspective-1000">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
          Powerful <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-purple-600">Features</span>
        </h1>
        <p className="text-xl text-slate-500 font-medium">Everything you need to manage your tuition institute efficiently.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm"
          >
            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
              <feature.icon className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">{feature.title}</h3>
            <p className="text-slate-500 font-medium">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
