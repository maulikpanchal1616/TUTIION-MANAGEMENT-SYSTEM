import { motion } from "framer-motion"
import { Building2, Trophy, Users, Target } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24 font-sans relative overflow-hidden">
      {/* Background Mesh */}
      <div className="absolute top-0 inset-x-0 h-[800px] pointer-events-none z-0 opacity-40">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px]" />
        <div className="absolute top-40 -left-40 w-[600px] h-[600px] rounded-full bg-purple-500/10 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold text-xs uppercase tracking-widest mb-6">
            <Building2 className="w-4 h-4" /> Our Story
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter mb-6">
            Pioneering the future of <span className="text-gradient">education.</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium">
            Knowledge Group Tuition was founded with a single mission: to empower students with world-class education tools and top-tier pedagogical strategies.
          </p>
        </div>

        {/* Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-premium hover-scale">
            <Target className="w-12 h-12 text-indigo-600 mb-6" />
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
            <p className="text-slate-500 leading-relaxed">
              To democratize access to premium education by providing an intuitive, hyper-fast, and deeply engaging learning management system for students globally.
            </p>
          </div>
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-premium hover-scale">
            <Users className="w-12 h-12 text-purple-600 mb-6" />
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Community</h3>
            <p className="text-slate-500 leading-relaxed">
              We foster a community of brilliant educators and ambitious learners, ensuring every student has the mentorship required to excel in their academic journey.
            </p>
          </div>
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-premium hover-scale">
            <Trophy className="w-12 h-12 text-amber-500 mb-6" />
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
            <p className="text-slate-500 leading-relaxed">
              To be the gold standard in digital tuition, setting benchmarks for academic integrity, performance analytics, and student success rates worldwide.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-slate-900 rounded-[3rem] p-16 text-center shadow-[0_20px_40px_-15px_rgba(0,0,0,0.2)] relative overflow-hidden">
          <div className="absolute inset-0 bg-mesh opacity-20" />
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <div className="text-5xl font-black text-white mb-2">15k+</div>
              <div className="text-slate-400 font-bold uppercase tracking-widest text-sm">Active Students</div>
            </div>
            <div>
              <div className="text-5xl font-black text-white mb-2">500+</div>
              <div className="text-slate-400 font-bold uppercase tracking-widest text-sm">Expert Tutors</div>
            </div>
            <div>
              <div className="text-5xl font-black text-white mb-2">99%</div>
              <div className="text-slate-400 font-bold uppercase tracking-widest text-sm">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
