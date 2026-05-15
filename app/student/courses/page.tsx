"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { createClient } from "@/utils/supabase/client"
import { BookOpen, Video, FileText, ChevronRight } from "lucide-react"

export default function StudentCoursesPage() {
  const [courses, setCourses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    async function fetchCourses() {
      // In a real scenario, this joins with an enrollments table
      // For now, we fetch all active courses to demonstrate the UI
      const { data, error } = await supabase
        .from('courses')
        .select(`
          *,
          admins ( full_name )
        `)
      
      if (!error && data) {
        setCourses(data)
      }
      setLoading(false)
    }
    fetchCourses()
  }, [])

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">My Enrolled Courses</h1>
        <p className="text-slate-500">Access your study materials, recorded lectures, and course details.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map(i => <div key={i} className="h-64 bg-slate-200 animate-pulse rounded-[2rem] w-full" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, idx) => (
            <motion.div 
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow group"
            >
              {/* Course Header/Cover */}
              <div className="h-32 bg-gradient-to-br from-indigo-500 to-purple-600 relative p-6 flex flex-col justify-end">
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold">
                  {course.subject}
                </div>
                <h3 className="text-xl font-bold text-white relative z-10">{course.title}</h3>
              </div>

              {/* Course Details */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 text-xs font-bold">
                    {course.admins?.full_name?.charAt(0) || 'T'}
                  </div>
                  <span className="text-sm font-medium text-slate-600">
                    Prof. {course.admins?.full_name || 'Tutor'}
                  </span>
                </div>

                <p className="text-sm text-slate-500 line-clamp-2 mb-6 flex-1">
                  {course.description || "Comprehensive syllabus covering all fundamental concepts."}
                </p>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <button className="flex items-center justify-center gap-2 py-2 bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded-xl transition-colors text-xs font-bold">
                    <Video className="w-4 h-4" /> Lectures
                  </button>
                  <button className="flex items-center justify-center gap-2 py-2 bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded-xl transition-colors text-xs font-bold">
                    <FileText className="w-4 h-4" /> Notes
                  </button>
                </div>

                <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2">
                  Go to Course <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}

          {courses.length === 0 && (
            <div className="col-span-full p-12 text-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-300">
               <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
               <p className="text-lg font-bold text-slate-600">No Active Enrollments</p>
               <p className="text-sm text-slate-500">Contact your administrator to get enrolled in courses.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
