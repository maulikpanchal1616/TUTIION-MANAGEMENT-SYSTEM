"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { createClient } from "@/utils/supabase/client"
import { CheckCircle2, XCircle, Clock, Calendar as CalendarIcon } from "lucide-react"

export default function StudentAttendancePage() {
  const [attendance, setAttendance] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    async function fetchAttendance() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data, error } = await supabase
        .from('attendance')
        .select(`
          *,
          courses (title)
        `)
        .eq('student_id', user.id)
        .order('date', { ascending: false })
      
      if (!error && data) {
        setAttendance(data)
      }
      setLoading(false)
    }
    fetchAttendance()
  }, [])

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Attendance Records</h1>
        <p className="text-slate-500">Track your daily presence across all enrolled courses.</p>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-4">
          {[1,2,3,4].map(i => <div key={i} className="h-24 bg-slate-200 rounded-2xl w-full" />)}
        </div>
      ) : (
        <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Recent Logs</h3>
            <div className="flex gap-4 text-sm font-medium">
              <span className="flex items-center gap-2 text-green-600"><CheckCircle2 className="w-4 h-4"/> Present</span>
              <span className="flex items-center gap-2 text-red-600"><XCircle className="w-4 h-4"/> Absent</span>
              <span className="flex items-center gap-2 text-amber-600"><Clock className="w-4 h-4"/> Late</span>
            </div>
          </div>
          
          <div className="divide-y divide-slate-100">
            {attendance.map((record, idx) => (
              <motion.div 
                key={record.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    record.status === 'present' ? 'bg-green-50 text-green-600' :
                    record.status === 'absent' ? 'bg-red-50 text-red-600' :
                    'bg-amber-50 text-amber-600'
                  }`}>
                    {record.status === 'present' ? <CheckCircle2 className="w-6 h-6" /> : 
                     record.status === 'absent' ? <XCircle className="w-6 h-6" /> : 
                     <Clock className="w-6 h-6" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{record.courses?.title || 'General Session'}</h4>
                    <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                      <CalendarIcon className="w-4 h-4" />
                      {new Date(record.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className={`text-sm font-bold uppercase tracking-wider ${
                    record.status === 'present' ? 'text-green-600' :
                    record.status === 'absent' ? 'text-red-600' :
                    'text-amber-600'
                  }`}>
                    {record.status}
                  </div>
                  {record.remarks && (
                    <div className="text-xs text-slate-500 mt-1 italic max-w-[200px] truncate">
                      "{record.remarks}"
                    </div>
                  )}
                </div>
              </motion.div>
            ))}

            {attendance.length === 0 && (
              <div className="p-12 text-center text-slate-500">
                No attendance records found.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
