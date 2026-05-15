"use client"

import { motion } from "framer-motion"
import { Briefcase, MapPin, Clock, ArrowRight, Zap, Users, GraduationCap } from "lucide-react"

export default function CareersPage() {
  const jobs = [
    {
      title: "Senior Physics Instructor",
      type: "Full-time",
      location: "San Francisco, CA",
      department: "Academics",
    },
    {
      title: "Mathematics Curriculum Developer",
      type: "Remote",
      location: "United States",
      department: "Education",
    },
    {
      title: "Student Success Manager",
      type: "Full-time",
      location: "San Francisco, CA",
      department: "Operations",
    },
    {
      title: "Frontend Engineer (Next.js)",
      type: "Hybrid",
      location: "San Francisco, CA",
      department: "Engineering",
    }
  ]

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto perspective-1000 min-h-screen">
      {/* Background Ambient Glows */}
      <div className="fixed top-0 inset-x-0 h-screen overflow-hidden pointer-events-none z-[-1]" style={{ transformStyle: "preserve-3d" }}>
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-[120px]" />
        <div className="absolute top-40 -left-40 w-[600px] h-[600px] rounded-full bg-purple-500/5 blur-[120px]" />
      </div>

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="text-center max-w-3xl mx-auto mb-20"
      >
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
          Join Our <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-purple-600">Mission</span>
        </h1>
        <p className="text-xl text-slate-500 font-medium">
          We are looking for passionate educators, engineers, and operators to help us build the future of tuition management.
        </p>
      </motion.div>

      {/* Perks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        <motion.div 
          whileHover={{ y: -5, scale: 1.02 }}
          className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm"
        >
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Impactful Work</h3>
          <p className="text-slate-500">Shape the educational journey of thousands of students daily.</p>
        </motion.div>
        <motion.div 
          whileHover={{ y: -5, scale: 1.02 }}
          className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm"
        >
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Great Team</h3>
          <p className="text-slate-500">Work alongside industry experts and passionate professionals.</p>
        </motion.div>
        <motion.div 
          whileHover={{ y: -5, scale: 1.02 }}
          className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm"
        >
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Continuous Learning</h3>
          <p className="text-slate-500">We invest heavily in your professional and personal development.</p>
        </motion.div>
      </div>

      {/* Job Listings */}
      <div>
        <h2 className="text-3xl font-black text-slate-900 mb-8">Open Positions</h2>
        <div className="space-y-4">
          {jobs.map((job, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1, type: "spring" }}
              whileHover={{ scale: 1.01, x: 5 }}
              className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <div className="text-sm font-bold text-indigo-600 mb-2">{job.department}</div>
                <h3 className="text-xl font-black text-slate-900">{job.title}</h3>
                <div className="flex items-center gap-4 mt-3 text-slate-500 text-sm font-medium">
                  <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {job.type}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-slate-400 font-medium group-hover:text-indigo-600 transition-colors">View Details</span>
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <ArrowRight className="w-5 h-5 group-hover:-rotate-45 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
