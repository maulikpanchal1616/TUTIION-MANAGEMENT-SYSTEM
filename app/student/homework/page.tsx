"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { createClient } from "@/utils/supabase/client"
import { FileUpload } from "@/components/ui/FileUpload"
import { FileText, CheckCircle2, Clock, AlertCircle, Calendar } from "lucide-react"

export default function StudentHomeworkPage() {
  const [assignments, setAssignments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    async function fetchHomework() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      setUser(user)

      // Fetch homework with student's specific submissions securely
      const { data, error } = await supabase
        .from('homework')
        .select(`
          *,
          courses (title, subject),
          homework_submissions!left (
            id,
            status,
            grade,
            feedback,
            submitted_at,
            file_url
          )
        `)
        .order('due_date', { ascending: true })

      if (!error && data) {
        // Filter out submissions belonging to other students happens at RLS level
        setAssignments(data)
      }
      setLoading(false)
    }
    fetchHomework()
  }, [])

  const handleUploadSuccess = (url: string, path: string, homeworkId: string) => {
    // Save submission to database
    supabase.from('homework_submissions').insert({
      homework_id: homeworkId,
      student_id: user?.id,
      file_url: path,
      status: 'submitted'
    }).then(() => {
      // Refresh UI locally or re-fetch
      setAssignments(prev => prev.map(a => 
        a.id === homeworkId 
          ? { ...a, homework_submissions: [{ status: 'submitted', file_url: path }] } 
          : a
      ))
    })
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">My Assignments</h1>
        <p className="text-slate-500">View and submit your pending coursework securely.</p>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-4">
          {[1,2,3].map(i => <div key={i} className="h-40 bg-slate-200 rounded-[2rem] w-full" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {assignments.map((assignment, idx) => {
            const submission = assignment.homework_submissions?.[0]
            const isSubmitted = !!submission
            const isLate = new Date(assignment.due_date) < new Date() && !isSubmitted

            return (
              <motion.div 
                key={assignment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200 flex flex-col"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      isSubmitted ? 'bg-green-50 text-green-600' : isLate ? 'bg-red-50 text-red-600' : 'bg-indigo-50 text-indigo-600'
                    }`}>
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{assignment.title}</h3>
                      <p className="text-sm font-medium text-slate-500">{assignment.courses?.title}</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                    isSubmitted ? 'bg-green-100 text-green-700' : isLate ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {isSubmitted ? <CheckCircle2 className="w-3 h-3" /> : isLate ? <AlertCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                    {isSubmitted ? 'Submitted' : isLate ? 'Overdue' : 'Pending'}
                  </div>
                </div>

                <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-3">{assignment.description}</p>

                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 bg-slate-50 p-3 rounded-xl mb-6">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  Due: {new Date(assignment.due_date).toLocaleDateString()}
                </div>

                {!isSubmitted ? (
                  <FileUpload 
                    bucket="homework" 
                    onUploadSuccess={(url, path) => handleUploadSuccess(url, path, assignment.id)}
                    label="Upload Assignment (PDF/Img)"
                  />
                ) : (
                  <div className="p-4 bg-green-50 border border-green-100 rounded-2xl text-center">
                    <p className="text-green-700 font-bold text-sm mb-1">Assignment Securely Submitted</p>
                    <p className="text-xs text-green-600 font-medium">
                      Grade: {submission.grade || 'Pending Review'}
                    </p>
                    {submission.feedback && (
                      <div className="mt-3 p-3 bg-white/50 rounded-xl text-xs text-slate-700 text-left italic">
                        " {submission.feedback} "
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )
          })}
          
          {assignments.length === 0 && (
            <div className="col-span-full p-12 text-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-300">
               <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
               <p className="text-lg font-bold text-slate-600">No Assignments Yet</p>
               <p className="text-sm text-slate-500">You're all caught up! Enjoy your free time.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
