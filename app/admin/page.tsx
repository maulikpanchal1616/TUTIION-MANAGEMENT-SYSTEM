"use client"

import { motion } from "framer-motion"
import { 
  Users, 
  BookOpen, 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  MoreVertical,
  Plus,
  Search,
  Filter,
  Download,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Clock,
  ArrowRight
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
import { Button } from "@/components/ui/Button"

import { useState, useEffect } from "react"
import { createClient } from "@/utils/supabase/client"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const revenueData = [
  { name: 'Jan', value: 45000 },
  { name: 'Feb', value: 52000 },
  { name: 'Mar', value: 48000 },
  { name: 'Apr', value: 61000 },
  { name: 'May', value: 55000 },
  { name: 'Jun', value: 67000 },
]

export default function AdminDashboard() {
  const [stats, setStats] = useState({ students: 0, courses: 0 })
  const [recentStudents, setRecentStudents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    async function loadDashboardData() {
      // Fetch total courses
      const { count: courseCount } = await supabase
        .from('courses')
        .select('*', { count: 'exact', head: true })

      // Fetch total students
      const { count: studentCount } = await supabase
        .from('students')
        .select('*', { count: 'exact', head: true })

      // Fetch recent students
      const { data: studentsData } = await supabase
        .from('students')
        .select('*')
        .order('enrolled_at', { ascending: false })
        .limit(5)

      setStats({
        courses: courseCount || 0,
        students: studentCount || 0
      })

      if (studentsData) {
        setRecentStudents(studentsData)
      }
      setLoading(false)
    }

    loadDashboardData()
  }, [])

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* 1. Global Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Students", value: stats.students.toString(), change: "Live", trend: "up", icon: Users, color: "text-indigo-600", bg: "bg-indigo-50" },
          { label: "Active Courses", value: stats.courses.toString(), change: "Live", trend: "up", icon: BookOpen, color: "text-purple-600", bg: "bg-purple-50" },
          { label: "Monthly Revenue", value: "$0", change: "Setup Required", trend: "up", icon: DollarSign, color: "text-green-600", bg: "bg-green-50" },
          { label: "Pending Fees", value: "$0", change: "Setup Required", trend: "down", icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            {...fadeInUp}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200 hover:shadow-md transition-shadow relative overflow-hidden group"
          >
            <div className={`absolute top-0 right-0 w-24 h-24 ${stat.bg} blur-3xl rounded-full -mr-10 -mt-10 opacity-50 group-hover:opacity-100 transition-opacity`} />
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
                {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <div className="relative z-10">
              <div className="text-slate-500 text-sm font-medium mb-1 uppercase tracking-wider">{stat.label}</div>
              <div className="text-3xl font-bold text-slate-900">{loading ? "..." : stat.value}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 2. Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          {...fadeInUp}
          className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-200"
        >
          <div className="flex items-center justify-between mb-10">
             <div>
               <h3 className="text-xl font-bold text-slate-900">Revenue Growth</h3>
               <p className="text-sm text-slate-500">Financial performance over the last 6 months</p>
             </div>
             <Button variant="outline" size="sm">
               <Download className="w-4 h-4 mr-2" /> Export CSV
             </Button>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          {...fadeInUp}
          transition={{ delay: 0.2 }}
          className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-200"
        >
          <h3 className="text-xl font-bold text-slate-900 mb-8">System Health</h3>
          <div className="space-y-8">
             {[
               { label: "Server Load", value: 42, color: "bg-indigo-500" },
               { label: "API Latency", value: 12, color: "bg-green-500" },
               { label: "Database", value: 100, color: "bg-amber-500" },
               { label: "Storage", value: 65, color: "bg-purple-500" },
             ].map((item, i) => (
               <div key={i} className="space-y-3">
                 <div className="flex justify-between text-sm">
                   <span className="font-bold text-slate-700">{item.label}</span>
                   <span className="text-slate-400 font-medium">{item.value}%</span>
                 </div>
                 <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                   <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    className={`h-full ${item.color} rounded-full`}
                   />
                 </div>
               </div>
             ))}
          </div>
          <div className="mt-10 p-6 bg-slate-900 rounded-[2rem] text-white">
             <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span className="font-bold">Database Connected</span>
             </div>
             <p className="text-xs text-slate-400">Live securely connected to Supabase PostgreSQL instance.</p>
          </div>
        </motion.div>
      </div>

      {/* 3. Student Management Table (Live Data) */}
      <motion.div 
        {...fadeInUp}
        className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden"
      >
        <div className="p-10 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
           <div>
             <h3 className="text-2xl font-bold text-slate-900">Recent Enrollments</h3>
             <p className="text-sm text-slate-500 mt-1">Live data showing the most recent student registrations.</p>
           </div>
           <div className="flex items-center gap-4">
              <Button variant="primary" size="sm" onClick={() => window.location.href = '/admin/students'}>
                View All Students <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-10 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Student</th>
                <th className="px-10 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Grade</th>
                <th className="px-10 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Contact</th>
                <th className="px-10 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Enrolled Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-500">Loading live data...</td>
                </tr>
              ) : recentStudents.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-500">No students enrolled yet.</td>
                </tr>
              ) : recentStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
                         {student.full_name?.charAt(0) || 'U'}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{student.full_name || 'Unknown'}</div>
                        <div className="text-xs text-slate-500">{student.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6 text-sm font-medium text-slate-600">{student.grade || 'Unassigned'}</td>
                  <td className="px-10 py-6 text-sm font-medium text-slate-600">{student.parent_contact || 'No Contact Info'}</td>
                  <td className="px-10 py-6 text-sm font-medium text-slate-600">
                    {new Date(student.enrolled_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}

