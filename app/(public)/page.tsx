"use client"

import Link from "next/link"
import { motion, Variants } from "framer-motion"
import { GraduationCap, ArrowRight, ShieldCheck, Zap, Users, BookOpen, CheckCircle2, ChevronRight } from "lucide-react"

export default function LandingPage() {
  // Staggered animation variants
  const containerVars: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const itemVars: Variants = {
    hidden: { opacity: 0, y: 30, rotateX: 20 },
    show: { opacity: 1, y: 0, rotateX: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
  }

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden font-sans perspective-1000">
      {/* Background Ambient Glows & 3D Shapes */}
      <div className="absolute top-0 inset-x-0 h-screen overflow-hidden pointer-events-none z-0" style={{ transformStyle: "preserve-3d" }}>
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px]" />
        <div className="absolute top-40 -left-40 w-[600px] h-[600px] rounded-full bg-purple-500/10 blur-[120px]" />
        
        {/* Floating 3D Elements */}
        <motion.div 
          animate={{ rotateY: 360, rotateX: 360, y: [0, -50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-40 right-20 w-32 h-32 rounded-full bg-gradient-to-tr from-indigo-400 to-purple-400 blur-sm opacity-20"
        />
        <motion.div 
          animate={{ rotateY: -360, rotateZ: 360, y: [0, 50, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-40 left-20 w-48 h-48 rounded-[3rem] bg-gradient-to-br from-blue-400 to-emerald-400 blur-md opacity-10 rotate-45"
        />
      </div>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-32 md:pt-40 pb-32">
        <motion.div 
          variants={containerVars}
          initial="hidden"
          animate="show"
          className="text-center max-w-4xl mx-auto"
          style={{ transformStyle: "preserve-3d" }}
        >

          <motion.h1 
            variants={itemVars} 
            className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[1.1] mb-8"
          >
            Manage your tuition <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-purple-600 drop-shadow-sm">
              effortlessly.
            </span>
          </motion.h1>

          <motion.p variants={itemVars} className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-12">
            The premium, secure, and ultra-fast platform designed for modern educators and ambitious students. Experience learning in a powerful new dimension.
          </motion.p>

          <motion.div variants={itemVars} className="flex flex-col sm:flex-row items-center justify-center gap-4 perspective-1000">
            <Link 
              href="/login"
              className="w-full sm:w-auto block"
            >
              <motion.button 
                whileHover={{ scale: 1.05, rotateX: 10, rotateY: -10, boxShadow: "0 20px 40px -10px rgba(99,102,241,0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-8 py-4 bg-indigo-600 text-white rounded-2xl text-lg font-bold transition-colors shadow-lg"
              >
                Enter Dashboard
              </motion.button>
            </Link>
            <Link 
              href="/courses"
              className="w-full sm:w-auto block"
            >
              <motion.button 
                whileHover={{ scale: 1.05, rotateX: 10, rotateY: 10, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl text-lg font-bold transition-colors shadow-sm"
              >
                Explore Catalog
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* 3D Feature Bento Box */}
        <motion.div 
          initial={{ opacity: 0, y: 60, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.6, duration: 1, type: "spring", stiffness: 80 }}
          className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-6 perspective-1000"
        >
          {/* Large Card */}
          <motion.div 
            whileHover={{ y: -10, rotateX: 2, rotateY: -2, z: 20 }}
            className="md:col-span-2 bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 relative overflow-hidden group"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* 3D Sphere Inside */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-xl -mr-20 -mt-20 transition-transform duration-1000 group-hover:scale-150 group-hover:rotate-180" />
            
            <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 relative z-10 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-4 relative z-10 tracking-tight">Proven Academic Excellence</h3>
            <p className="text-slate-500 max-w-md relative z-10 font-medium leading-relaxed">Over 95% of our students achieve top grades. Our comprehensive curriculum and dedicated faculty ensure that every student reaches their full potential through personalized attention.</p>
          </motion.div>

          {/* Dark Card */}
          <motion.div 
            whileHover={{ y: -10, rotateX: 2, rotateY: 2, z: 20 }}
            className="bg-slate-900 rounded-[2.5rem] p-10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] relative overflow-hidden group border border-slate-800"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-500/30 rounded-full blur-[60px] transition-transform duration-700 group-hover:scale-150" />
            <ShieldCheck className="w-12 h-12 text-purple-400 mb-6 relative z-10" />
            <h3 className="text-2xl font-black text-white mb-4 relative z-10">Safe & Focused Learning</h3>
            <p className="text-slate-400 relative z-10 font-medium">We provide a highly monitored, distraction-free environment where students can focus entirely on their academic growth.</p>
          </motion.div>

          {/* Small Card 1 */}
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm hover:shadow-xl transition-all"
          >
            <Users className="w-10 h-10 text-emerald-500 mb-6" />
            <h3 className="text-xl font-black text-slate-900 mb-3">Expert Faculty</h3>
            <p className="text-slate-500 font-medium">Learn directly from industry experts and passionate educators with years of proven teaching experience.</p>
          </motion.div>

          {/* Small Card 2 */}
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm hover:shadow-xl transition-all"
          >
            <BookOpen className="w-10 h-10 text-amber-500 mb-6" />
            <h3 className="text-xl font-black text-slate-900 mb-3">Premium Materials</h3>
            <p className="text-slate-500 font-medium">Access our exclusive library of premium notes, video lectures, and weekly mock examinations.</p>
          </motion.div>

          {/* CTA Card */}
          <motion.div 
            whileHover={{ y: -10, rotateX: -5 }}
            className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[2.5rem] p-10 shadow-[0_20px_40px_-15px_rgba(99,102,241,0.5)] text-white flex flex-col justify-between group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
            <div className="relative z-10">
              <h3 className="text-3xl font-black mb-3 tracking-tight">Start Your Journey</h3>
              <p className="text-indigo-200 mb-8 font-medium">Join thousands of successful students who have transformed their careers with us.</p>
            </div>
            <Link href="/login" className="relative z-10 flex items-center justify-between w-full p-5 bg-white/10 hover:bg-white/20 rounded-2xl transition-colors font-bold backdrop-blur-md border border-white/10">
              <span className="text-lg">Enroll Now</span>
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Trust Section */}
        <div className="mt-32 text-center perspective-1000">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10">Trusted by Premium Institutes Worldwide</p>
          <motion.div 
            initial={{ opacity: 0, rotateX: -40 }}
            whileInView={{ opacity: 1, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700"
          >
            {/* Mock Logos */}
            <div className="text-2xl font-black tracking-tighter text-slate-900">ACADEMY<span className="text-indigo-600">.PRO</span></div>
            <div className="text-2xl font-black italic text-slate-900">GlobalTutors</div>
            <div className="text-2xl font-black tracking-widest text-slate-900">EDUTECH</div>
            <div className="text-2xl font-black text-slate-900">NEXUS<span className="font-light">LEARNING</span></div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
