"use client"

import { motion } from "framer-motion"

export default function BlogPage() {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
          Educational <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-purple-600">Insights</span>
        </h1>
        <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-12">
          Discover the latest trends in education technology, teaching methodologies, and platform updates.
        </p>
        
        <div className="bg-white p-12 rounded-[2.5rem] border border-slate-200 shadow-sm inline-block">
          <div className="text-6xl mb-6">✍️</div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Our blog is launching soon!</h2>
          <p className="text-slate-500">We're busy writing amazing content for you. Check back later.</p>
        </div>
      </motion.div>
    </div>
  )
}
