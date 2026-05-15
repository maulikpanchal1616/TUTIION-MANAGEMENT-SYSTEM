"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { createClient } from "@/utils/supabase/client"
import { Award, Target, TrendingUp, Search } from "lucide-react"

export default function StudentTestsPage() {
  const [tests, setTests] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    async function fetchTests() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data, error } = await supabase
        .from('test_results')
        .select(`
          *,
          tests (title, max_marks, test_date, courses(title))
        `)
        .eq('student_id', user.id)
        .order('created_at', { ascending: false })
      
      if (!error && data) {
        setTests(data)
      }
      setLoading(false)
    }
    fetchTests()
  }, [])

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Test Results</h1>
        <p className="text-slate-500">Analyze your academic performance and historical test scores.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map(i => <div key={i} className="h-48 bg-slate-200 animate-pulse rounded-[2rem] w-full" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tests.map((result, idx) => {
            const percentage = Math.round((result.marks_obtained / result.tests.max_marks) * 100)
            const isExcellent = percentage >= 90
            const isGood = percentage >= 75 && percentage < 90
            
            return (
              <motion.div 
                key={result.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200 flex flex-col relative overflow-hidden group"
              >
                {/* Score Background Graphic */}
                <div className={`absolute -right-10 -top-10 w-40 h-40 rounded-full blur-3xl opacity-20 transition-opacity group-hover:opacity-40 ${
                  isExcellent ? 'bg-green-500' : isGood ? 'bg-indigo-500' : 'bg-amber-500'
                }`} />

                <div className="relative z-10 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-slate-50 rounded-2xl">
                      <Award className={`w-6 h-6 ${isExcellent ? 'text-green-600' : isGood ? 'text-indigo-600' : 'text-amber-600'}`} />
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-black text-slate-900">{percentage}%</div>
                      <div className="text-xs font-bold text-slate-400">
                        {result.marks_obtained} / {result.tests.max_marks} Marks
                      </div>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 line-clamp-1">{result.tests.title}</h3>
                  <p className="text-sm font-medium text-slate-500 mb-6">{result.tests.courses?.title}</p>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500 flex items-center gap-2"><Target className="w-4 h-4" /> Class Rank</span>
                      <span className="font-bold text-slate-900">#{result.rank || '-'}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500 flex items-center gap-2"><TrendingUp className="w-4 h-4" /> Feedback</span>
                      <span className="font-medium text-slate-700 truncate max-w-[120px]">{result.feedback || 'N/A'}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}

          {tests.length === 0 && (
            <div className="col-span-full p-12 text-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-300">
               <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
               <p className="text-lg font-bold text-slate-600">No Tests Found</p>
               <p className="text-sm text-slate-500">You haven't completed any tests yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
