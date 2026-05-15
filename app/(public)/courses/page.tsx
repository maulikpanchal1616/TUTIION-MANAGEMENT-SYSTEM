"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Search, 
  Filter, 
  Check, 
  X, 
  Zap, 
  Shield, 
  Trophy,
  GraduationCap,
  Sparkles,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/Button"
import { CourseCard } from "@/components/ui/CourseCard"

import { createClient } from "@/utils/supabase/client"

const categories = ["All", "Mathematics", "Physics", "Chemistry", "Computer Science", "Biology", "English", "Other"]

const plans = [
  {
    name: "Standard",
    price: "$99",
    features: ["Access to 1 Course", "Weekly Live Classes", "Digital Material", "Discord Support"],
    recommended: false
  },
  {
    name: "Pro Explorer",
    price: "$249",
    features: ["Access to 5 Courses", "Daily Live Classes", "Physical Material", "1-on-1 Mentorship", "Career Coaching"],
    recommended: true
  },
  {
    name: "Ultimate Elite",
    price: "$499",
    features: ["Full Catalog Access", "Priority Support", "Personal Tutor", "Internship Referrals", "Certification"],
    recommended: false
  }
]

export default function CoursesPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [courses, setCourses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    async function loadCourses() {
      const { data } = await supabase
        .from('courses')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (data) {
        setCourses(data)
      }
      setLoading(false)
    }
    loadCourses()
  }, [])

  const filteredCourses = courses.filter(course => {
    const matchesCategory = activeCategory === "All" || course.subject === activeCategory
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto perspective-1000">
      {/* Background Ambient Glows */}
      <div className="fixed top-0 inset-x-0 h-screen overflow-hidden pointer-events-none z-[-1]">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full bg-indigo-500/5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-purple-500/5 blur-[120px]" />
      </div>

      {/* 1. Header & Filter Section */}
      <section className="mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 mb-6 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-bold text-indigo-700">Enrollment Open for Summer 2026</span>
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
              Explore Our <br/> <span className="text-gradient">Premium Catalog</span>
            </h1>
            <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-xl">
              Curated by experts, designed for success. Choose from our specialized 
              learning paths and accelerate your academic journey with immersive 3D learning.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
             <div className="relative group flex-grow sm:w-80">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
               <input 
                type="text" 
                placeholder="Search courses..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-6 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm font-medium"
               />
             </div>
             <button className="h-[58px] px-8 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-sm active:scale-95">
               <Filter className="w-5 h-5" /> Filters
             </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-2xl whitespace-nowrap text-sm font-bold transition-all duration-300 border ${
                activeCategory === cat 
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200" 
                  : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 2. 3D Courses Grid */}
      <section className="mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course, i) => (
              <motion.div
                key={course.title}
                layout
                initial={{ opacity: 0, rotateX: 20, y: 50 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: i * 0.1, type: "spring", stiffness: 100 }}
                whileHover={{ y: -10, rotateX: 5, rotateY: -5, boxShadow: "0 25px 50px -12px rgba(99, 102, 241, 0.25)" }}
                className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm flex flex-col group relative overflow-hidden"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* 3D Decorative Abstract Image inside card */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700" />
                
                <div className="relative z-10 flex-grow">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">
                      All Levels
                    </span>
                    <span className="flex items-center gap-1 text-sm font-bold text-slate-700 bg-amber-50 px-2 py-1 rounded-md">
                      <span className="text-amber-500">★</span> 4.9
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-black text-slate-900 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">
                    {course.title}
                  </h3>
                  
                  <p className="text-sm font-medium text-slate-500 mb-6 flex items-center gap-2 line-clamp-2">
                    {course.description}
                  </p>
                </div>

                <div className="relative z-10 pt-6 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Subject</div>
                    <div className="text-xl font-black text-slate-900">{course.subject}</div>
                  </div>
                  <button className="bg-slate-900 hover:bg-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-bold transition-colors shadow-md active:scale-95">
                    Enroll 3D
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* 3. 3D Pricing Section */}
      <section className="mb-32 perspective-1000">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Flexible <span className="text-gradient">Pricing Plans</span></h2>
          <p className="text-slate-500 text-lg font-medium">Choose the plan that best fits your learning goals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, i) => (
            <motion.div 
              key={plan.name}
              initial={{ opacity: 0, rotateY: -30, z: -100 }}
              whileInView={{ opacity: 1, rotateY: 0, z: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.2, type: "spring" }}
              className={`relative bg-white rounded-[2.5rem] p-10 flex flex-col ${
                plan.recommended 
                  ? "border-2 border-indigo-500 shadow-[0_20px_40px_-15px_rgba(99,102,241,0.3)] md:-translate-y-4 md:scale-105 z-10" 
                  : "border border-slate-200 shadow-sm"
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="mb-8 text-center border-b border-slate-100 pb-8">
                <div className="text-indigo-600 font-black mb-4 uppercase tracking-widest text-sm">{plan.name}</div>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-6xl font-black text-slate-900">{plan.price}</span>
                  <span className="text-slate-500 font-bold">/term</span>
                </div>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map(feature => (
                  <div key={feature} className="flex items-center gap-3 text-slate-700 font-medium">
                    <div className="w-6 h-6 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-indigo-600" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                className={`w-full py-4 rounded-xl text-lg font-bold transition-all shadow-md active:scale-95 ${
                  plan.recommended 
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200" 
                    : "bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200"
                }`}
              >
                Choose {plan.name}
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Feature Comparison */}
      <section className="mb-32">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900 rounded-[3rem] p-12 border border-slate-800 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] overflow-hidden relative"
        >
          {/* Internal 3D Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-indigo-500/20 blur-[100px]" />
          
          <h2 className="text-3xl md:text-4xl font-black text-white mb-16 text-center relative z-10 tracking-tight">
            Why Study With <span className="text-indigo-400">KnowledgeUI?</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {[
              { icon: Zap, title: "Speed", desc: "Our adaptive learning algorithms help you master concepts 3x faster than traditional methods." },
              { icon: Shield, title: "Quality", desc: "Curriculum vetted by university professors and top researchers in the field." },
              { icon: Trophy, title: "Results", desc: "94% of our students report significant improvement in their academic grades within 3 months." }
            ].map((f, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10 }}
                className="text-center space-y-4 p-6 rounded-3xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white mx-auto shadow-lg shadow-indigo-500/20">
                  <f.icon className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-black text-white">{f.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed font-medium">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 5. Final CTA */}
      <section className="text-center py-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <motion.div 
            animate={{ rotateY: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 bg-white shadow-xl border border-slate-100 rounded-3xl flex items-center justify-center text-indigo-600 mx-auto mb-8 perspective-1000"
            style={{ transformStyle: "preserve-3d" }}
          >
            <GraduationCap className="w-12 h-12" />
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight tracking-tight">
            Not Sure Which Path <br /> is Right for You?
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-xl font-medium">
            Talk to our academic advisors today and get a personalized 
            learning roadmap tailored to your goals.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
            <button className="h-14 px-10 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-lg transition-all shadow-[0_8px_30px_rgb(99,102,241,0.3)] hover:-translate-y-1 active:scale-95">
              Get Expert Advice
            </button>
            <button className="h-14 px-10 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-sm hover:-translate-y-1 active:scale-95 group">
              View Catalog PDF
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
