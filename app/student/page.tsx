"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/utils/supabase/client"
import { studentApi } from "@/lib/api/students"
import { motion } from "framer-motion"
import { 
  Users, 
  BookOpen, 
  Clock, 
  TrendingUp, 
  Calendar, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  Bell,
  Search,
  ChevronRight,
  MoreVertical,
  Download,
  Loader2
} from "lucide-react"
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts'

const performanceData = [
  { name: 'Jan', score: 85 },
  { name: 'Feb', score: 88 },
  { name: 'Mar', score: 92 },
  { name: 'Apr', score: 90 },
  { name: 'May', score: 95 },
  { name: 'Jun', score: 98 },
]

const attendanceData = [
  { day: 'Mon', hours: 6 },
  { day: 'Tue', hours: 5 },
  { day: 'Wed', hours: 7 },
  { day: 'Thu', hours: 4 },
  { day: 'Fri', hours: 6 },
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

import { DashboardSkeleton } from "@/components/ui/Skeleton"

export default function StudentDashboard() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    attendance: "0%",
    avgGrade: "N/A",
    pendingTasks: 0,
    activeCourses: 0
  })
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    async function loadData() {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return
        setUser(user)

        const [attendance, tests, homework] = await Promise.all([
          studentApi.getAttendance(user.id),
          studentApi.getTestResults(user.id),
          studentApi.getHomework(user.id)
        ])

        // Calculate Stats
        const attendanceRate = attendance.length > 0 
          ? Math.round((attendance.filter((a: any) => a.status === 'present').length / attendance.length) * 100) 
          : 0
        
        const avgScore = tests.length > 0
          ? Math.round(tests.reduce((acc: number, t: any) => acc + Number(t.marks_obtained), 0) / tests.length)
          : 0

        setStats({
          attendance: `${attendanceRate}%`,
          avgGrade: avgScore > 90 ? "A+" : avgScore > 80 ? "A" : avgScore > 70 ? "B" : "C",
          pendingTasks: homework.filter((h: any) => !h.homework_submissions?.[0]).length,
          activeCourses: 6
        })

      } catch (error) {
        console.error("Dashboard Error:", error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  if (loading) {
    return <DashboardSkeleton />
  }

  const statItems = [
    { label: "Attendance", value: stats.attendance, sub: "Real-time records", icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
    { label: "Avg. Grade", value: stats.avgGrade, sub: "Based on tests", icon: TrendingUp, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "Pending Tasks", value: stats.pendingTasks, sub: "Due soon", icon: AlertCircle, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Courses", value: `${stats.activeCourses} Active`, sub: "All in progress", icon: BookOpen, color: "text-purple-600", bg: "bg-purple-50" },
  ]

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Top Welcome Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Welcome back, {user?.user_metadata?.full_name || 'Student'}! 👋
          </h1>
          <p className="text-slate-500">You've completed <span className="font-bold text-indigo-600">85%</span> of your weekly goals. Keep it up!</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search lessons..."
              className="pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 transition-all w-64"
            />
          </div>
          <button className="relative w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center hover:bg-white transition-all group">
            <Bell className="w-5 h-5 text-slate-600 group-hover:text-indigo-600" />
            <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statItems.map((stat, i) => (
          <motion.div 
            key={i}
            {...fadeInUp}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <button className="text-slate-400 hover:text-slate-600">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
            <div>
              <div className="text-slate-500 text-sm font-medium mb-1">{stat.label}</div>
              <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
              <div className={`text-xs mt-2 ${stat.color} font-medium`}>{stat.sub}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Analytics */}
        <motion.div 
          {...fadeInUp}
          className="lg:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Performance Analytics</h3>
              <p className="text-sm text-slate-500">Academic progress over the last 6 months</p>
            </div>
            <select className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm text-slate-600 outline-none">
              <option>Year 2026</option>
              <option>Year 2025</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Study Schedule */}
        <motion.div 
          {...fadeInUp}
          transition={{ delay: 0.2 }}
          className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 flex flex-col"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-900">Study Hours</h3>
            <Calendar className="w-5 h-5 text-indigo-500" />
          </div>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={attendanceData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Bar dataKey="hours" fill="#e2e8f0" radius={[4, 4, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-500 text-sm">Next Class</span>
              <span className="text-indigo-600 text-sm font-bold">10:30 AM</span>
            </div>
            <div className="p-4 bg-indigo-50 rounded-2xl flex items-center gap-4">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">Advanced Physics</div>
                <div className="text-xs text-indigo-600">Room 402 • Prof. Liam</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Homework & Assignments */}
        <motion.div 
          {...fadeInUp}
          className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200"
        >
          <h3 className="text-xl font-bold text-slate-900 mb-6">Recent Assignments</h3>
          <div className="space-y-4">
            {[
              { title: "Calculus Homework #4", due: "Today", status: "Pending", type: "Math" },
              { title: "Lab Report: Chemical Bonds", due: "Tomorrow", status: "Submitted", type: "Chemistry" },
              { title: "History Essay Draft", due: "May 15", status: "Review", type: "History" },
            ].map((task, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-all group">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    task.status === 'Submitted' ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-600'
                  }`}>
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{task.title}</div>
                    <div className="text-xs text-slate-500">Subject: {task.type} • Due {task.due}</div>
                  </div>
                </div>
                <div className={`text-xs font-bold px-3 py-1 rounded-full ${
                  task.status === 'Pending' ? 'bg-amber-100 text-amber-600' : 
                  task.status === 'Submitted' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  {task.status}
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-4 text-sm font-bold text-indigo-600 border border-indigo-100 rounded-2xl hover:bg-indigo-50 transition-all flex items-center justify-center gap-2 group">
            View All Assignments <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Study Materials */}
        <motion.div 
          {...fadeInUp}
          className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-900">Study Materials</h3>
            <button className="text-sm font-bold text-indigo-600 hover:underline">Newest</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: "Final Exam Prep", size: "4.2 MB", icon: FileText },
              { name: "Formula Sheet", size: "1.5 MB", icon: FileText },
              { name: "Sample Paper #2", size: "3.8 MB", icon: FileText },
              { name: "Reading List", size: "0.8 MB", icon: FileText },
            ].map((file, i) => (
              <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between group hover:border-indigo-200 hover:bg-white transition-all cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-600 shadow-sm">
                    <file.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{file.name}</div>
                    <div className="text-[10px] text-slate-500 font-medium uppercase">{file.size}</div>
                  </div>
                </div>
                <Download className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
              </div>
            ))}
          </div>
          <div className="mt-6 p-6 bg-indigo-600 rounded-[2rem] text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl rounded-full" />
            <h4 className="font-bold mb-2 relative z-10">Upgrade to Pro</h4>
            <p className="text-xs text-indigo-100 mb-4 relative z-10 leading-relaxed">Get access to 500+ premium video lessons and 1-on-1 expert doubt clearing.</p>
            <button className="bg-white text-indigo-600 px-6 py-2 rounded-xl text-xs font-bold relative z-10 hover:bg-indigo-50 transition-all">Go Premium</button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
