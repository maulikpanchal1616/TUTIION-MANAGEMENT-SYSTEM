"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { createClient } from "@/utils/supabase/client"
import { Users, Search, MoreVertical, ShieldAlert } from "lucide-react"

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  
  // Creation States
  const [isCreating, setIsCreating] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [newStudent, setNewStudent] = useState({ fullName: "", email: "", password: "", parentContact: "", grade: "" })
  const [successCredentials, setSuccessCredentials] = useState<{email: string, password: string} | null>(null)

  const supabase = createClient()

  async function fetchStudents() {
    const { data: { user } } = await supabase.auth.getUser()
    if (user?.user_metadata?.role !== 'admin') {
      setError("Unauthorized Access")
      setLoading(false)
      return
    }

    const { data, error } = await supabase
      .from('students')
      .select('*')
      .order('full_name', { ascending: true })
    
    if (!error && data) {
      setStudents(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const generatePassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*"
    let pass = ""
    for (let i = 0; i < 10; i++) pass += chars.charAt(Math.floor(Math.random() * chars.length))
    setNewStudent(prev => ({ ...prev, password: pass }))
  }

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const res = await fetch('/api/admin/create-student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStudent)
      })
      
      const data = await res.json()
      
      if (!res.ok) throw new Error(data.error)

      setSuccessCredentials({ email: newStudent.email, password: newStudent.password })
      setNewStudent({ fullName: "", email: "", password: "", parentContact: "", grade: "" })
      fetchStudents()
    } catch (err: any) {
      alert("Error: " + err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (error) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center text-red-600 bg-red-50 p-12 rounded-[2rem] border border-red-100 flex flex-col items-center gap-4">
          <ShieldAlert className="w-12 h-12" />
          <h2 className="text-2xl font-bold">{error}</h2>
          <p>You do not have permission to view student records.</p>
        </div>
      </div>
    )
  }

  const filteredStudents = students.filter(s => 
    s.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.email?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-8 animate-in fade-in duration-700 relative">

      {/* Create Student Modal */}
      {isCreating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl border border-slate-200 my-8"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-slate-900">Enroll New Student</h2>
              <button onClick={() => { setIsCreating(false); setSuccessCredentials(null); }} className="text-slate-400 hover:text-red-500 font-bold transition-colors">Close</button>
            </div>

            {successCredentials ? (
              <div className="space-y-6 animate-in zoom-in-95">
                <div className="bg-green-50 text-green-700 p-6 rounded-2xl border border-green-200">
                  <h3 className="font-black text-lg mb-2 flex items-center gap-2">✅ Student Created!</h3>
                  <p className="text-sm font-medium mb-4">The account is live. Please copy these credentials and share them with the student so they can log in.</p>
                  <div className="bg-white p-4 rounded-xl font-mono text-sm shadow-sm space-y-2">
                    <div><span className="text-slate-400 select-none">Email:</span> <span className="font-bold text-slate-900">{successCredentials.email}</span></div>
                    <div><span className="text-slate-400 select-none">Password:</span> <span className="font-bold text-slate-900">{successCredentials.password}</span></div>
                  </div>
                </div>
                <button onClick={() => { setIsCreating(false); setSuccessCredentials(null); }} className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold">
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleCreateStudent} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-sm font-bold text-slate-700 block mb-2">Full Name</label>
                    <input required type="text" value={newStudent.fullName} onChange={e => setNewStudent({...newStudent, fullName: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none" />
                  </div>
                  <div className="col-span-2">
                    <label className="text-sm font-bold text-slate-700 block mb-2">Student Email</label>
                    <input required type="email" value={newStudent.email} onChange={e => setNewStudent({...newStudent, email: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none" />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-slate-700 block mb-2">Grade / Level</label>
                    <input required type="text" value={newStudent.grade} onChange={e => setNewStudent({...newStudent, grade: e.target.value})} placeholder="e.g. 10th Grade" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none" />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-slate-700 block mb-2">Parent Contact</label>
                    <input required type="text" value={newStudent.parentContact} onChange={e => setNewStudent({...newStudent, parentContact: e.target.value})} placeholder="+1 234 567 890" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none" />
                  </div>
                  <div className="col-span-2">
                    <div className="flex justify-between items-end mb-2">
                      <label className="text-sm font-bold text-slate-700 block">Initial Password</label>
                      <button type="button" onClick={generatePassword} className="text-xs text-indigo-600 font-bold hover:underline">Generate Random</button>
                    </div>
                    <input required type="text" value={newStudent.password} onChange={e => setNewStudent({...newStudent, password: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none font-mono" placeholder="Set a secure password" />
                  </div>
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all disabled:opacity-70 mt-4">
                  {isSubmitting ? "Enrolling Student..." : "Create Student Account"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}

      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Student Directory</h1>
          <p className="text-slate-500">Manage all registered students securely.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group w-full md:w-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search students..."
              className="w-full md:w-64 pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>
          <button onClick={() => setIsCreating(true)} className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition-all shrink-0">
            Enrol Student
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                <th className="p-6">Student Info</th>
                <th className="p-6 hidden md:table-cell">Contact</th>
                <th className="p-6 hidden sm:table-cell">Grade</th>
                <th className="p-6 hidden lg:table-cell">Enrolled</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                [1,2,3,4,5].map(i => (
                  <tr key={i} className="animate-pulse">
                    <td className="p-6"><div className="h-10 bg-slate-200 rounded-xl w-48" /></td>
                    <td className="p-6 hidden md:table-cell"><div className="h-4 bg-slate-200 rounded w-32" /></td>
                    <td className="p-6 hidden sm:table-cell"><div className="h-4 bg-slate-200 rounded w-16" /></td>
                    <td className="p-6 hidden lg:table-cell"><div className="h-4 bg-slate-200 rounded w-24" /></td>
                    <td className="p-6 text-right"><div className="h-8 bg-slate-200 rounded w-8 ml-auto" /></td>
                  </tr>
                ))
              ) : filteredStudents.length > 0 ? (
                filteredStudents.map((student, idx) => (
                  <motion.tr 
                    key={student.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="hover:bg-slate-50 transition-colors group"
                  >
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                          {student.full_name?.charAt(0) || 'S'}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900">{student.full_name || 'Unknown User'}</div>
                          <div className="text-xs text-slate-500 md:hidden mt-1">{student.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 hidden md:table-cell">
                      <div className="text-sm font-medium text-slate-700">{student.email}</div>
                      <div className="text-xs text-slate-500 mt-1">{student.parent_contact || 'No Contact'}</div>
                    </td>
                    <td className="p-6 hidden sm:table-cell">
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
                        {student.grade || 'Unassigned'}
                      </span>
                    </td>
                    <td className="p-6 hidden lg:table-cell text-sm text-slate-500">
                      {new Date(student.enrolled_at || Date.now()).toLocaleDateString()}
                    </td>
                    <td className="p-6 text-right">
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-slate-500">
                    <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-lg font-bold text-slate-600">No Students Found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
