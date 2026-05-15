"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { createClient } from "@/utils/supabase/client"
import { BookOpen, Plus, Search, Upload, ShieldAlert, FileText } from "lucide-react"
import { FileUpload } from "@/components/ui/FileUpload"

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [uploadTarget, setUploadTarget] = useState<string | null>(null)
  const supabase = createClient()

  const [isCreating, setIsCreating] = useState(false)
  const [newCourse, setNewCourse] = useState({ title: "", subject: "", description: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function fetchCourses() {
    const { data: { user } } = await supabase.auth.getUser()
    if (user?.user_metadata?.role !== 'admin') {
      setError("Unauthorized Access")
      setLoading(false)
      return
    }

    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (!error && data) {
      setCourses(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchCourses()
  }, [])

  const handleMaterialUpload = (url: string, path: string) => {
    setUploadTarget(null)
    alert(`Material successfully uploaded and secured at: ${url}`)
  }

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    const { error } = await supabase.from('courses').insert([newCourse])
    if (!error) {
      setIsCreating(false)
      setNewCourse({ title: "", subject: "", description: "" })
      fetchCourses()
    } else {
      alert("Error creating course: " + error.message)
    }
    setIsSubmitting(false)
  }

  if (error) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center text-red-600 bg-red-50 p-12 rounded-[2rem] border border-red-100 flex flex-col items-center gap-4">
          <ShieldAlert className="w-12 h-12" />
          <h2 className="text-2xl font-bold">{error}</h2>
          <p>Admins only. Please contact IT if this is an error.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700 relative">
      
      {/* Create Course Modal */}
      {isCreating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl border border-slate-200"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-slate-900">Create New Course</h2>
              <button onClick={() => setIsCreating(false)} className="text-slate-400 hover:text-red-500 font-bold transition-colors">Close</button>
            </div>
            <form onSubmit={handleCreateCourse} className="space-y-5">
              <div>
                <label className="text-sm font-bold text-slate-700 block mb-2">Course Title</label>
                <input 
                  required
                  type="text" 
                  value={newCourse.title}
                  onChange={e => setNewCourse({...newCourse, title: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                  placeholder="e.g. Advanced Calculus"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-slate-700 block mb-2">Subject / Category</label>
                <input 
                  required
                  type="text" 
                  value={newCourse.subject}
                  onChange={e => setNewCourse({...newCourse, subject: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                  placeholder="e.g. Mathematics"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-slate-700 block mb-2">Description</label>
                <textarea 
                  required
                  rows={3}
                  value={newCourse.description}
                  onChange={e => setNewCourse({...newCourse, description: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-indigo-500 font-medium resize-none"
                  placeholder="Describe the syllabus..."
                />
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all disabled:opacity-70"
              >
                {isSubmitting ? "Creating..." : "Publish Course"}
              </button>
            </form>
          </motion.div>
        </div>
      )}

      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Course Management</h1>
          <p className="text-slate-500">Manage syllabus, assign tutors, and securely upload study materials.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group w-full md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search courses..."
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>
          <button 
            onClick={() => setIsCreating(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition-all shrink-0"
          >
            <Plus className="w-5 h-5" /> New Course
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          [1,2,3].map(i => <div key={i} className="h-64 bg-slate-200 animate-pulse rounded-[2rem] w-full" />)
        ) : courses.length > 0 ? (
          courses.map((course, idx) => (
            <motion.div 
              key={course.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden flex flex-col group"
            >
              <div className="p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{course.title}</h3>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">{course.subject}</div>
                  </div>
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col space-y-4">
                <p className="text-sm text-slate-600 line-clamp-2 flex-1">{course.description || "No description provided."}</p>
                
                {uploadTarget === course.id ? (
                  <div className="pt-4 border-t border-slate-100 animate-in fade-in slide-in-from-top-4">
                    <div className="flex items-center justify-between mb-3">
                       <span className="text-xs font-bold text-slate-700">Upload Secure Material</span>
                       <button onClick={() => setUploadTarget(null)} className="text-xs text-red-500 hover:underline">Cancel</button>
                    </div>
                    <FileUpload 
                      bucket="materials" 
                      onUploadSuccess={handleMaterialUpload} 
                      label="Upload PDF / Slides"
                    />
                  </div>
                ) : (
                  <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
                    <button className="flex items-center justify-center gap-2 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl text-xs font-bold transition-colors">
                      <FileText className="w-4 h-4" /> Manage
                    </button>
                    <button 
                      onClick={() => setUploadTarget(course.id)}
                      className="flex items-center justify-center gap-2 py-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-xl text-xs font-bold transition-colors"
                    >
                      <Upload className="w-4 h-4" /> Upload Material
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full p-12 text-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-300">
             <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
             <p className="text-lg font-bold text-slate-600">No Courses Built Yet</p>
             <p className="text-sm text-slate-500">Create your first course to start managing students.</p>
          </div>
        )}
      </div>
    </div>
  )
}
