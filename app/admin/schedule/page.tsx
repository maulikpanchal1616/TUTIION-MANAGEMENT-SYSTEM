"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Calendar as CalendarIcon, Clock, MapPin, Users, Plus, ShieldAlert } from "lucide-react"
import { createClient } from "@/utils/supabase/client"

export default function AdminSchedulePage() {
  const [schedule, setSchedule] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [activeTab, setActiveTab] = useState<"Active" | "Completed">("Active")
  
  const [isCreating, setIsCreating] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [newSession, setNewSession] = useState({ day: "Monday", time: "10:00 AM", course: "", type: "Online", tutor: "", room: "", status: "Active" })

  const supabase = createClient()

  async function fetchSchedule() {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (user?.user_metadata?.role !== 'admin') {
      setError("Unauthorized Access")
      setLoading(false)
      return
    }

    const { data, error } = await supabase
      .from('schedules')
      .select('*')
      .eq('status', activeTab)
      .order('created_at', { ascending: false })
    
    if (error) {
      if (error.message.includes("column \"status\" does not exist")) {
         alert("Database Error: You need to add the 'status' column to your schedules table. Please run the SQL command provided.")
      }
    } else if (data) {
      setSchedule(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchSchedule()
  }, [activeTab])

  const handleCreateSession = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const { error } = await supabase.from('schedules').insert([newSession])
    
    if (error) {
      alert("Error creating session: " + error.message)
    } else {
      setIsCreating(false)
      setNewSession({ day: "Monday", time: "10:00 AM", course: "", type: "Online", tutor: "", room: "", status: "Active" })
      fetchSchedule()
    }
    setIsSubmitting(false)
  }

  const handleMarkCompleted = async (id: string) => {
    await supabase.from('schedules').update({ status: 'Completed' }).eq('id', id)
    fetchSchedule()
  }

  if (error) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center text-red-600 bg-red-50 p-12 rounded-[2rem] border border-red-100 flex flex-col items-center gap-4">
          <ShieldAlert className="w-12 h-12" />
          <h2 className="text-2xl font-bold">{error}</h2>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700 relative">
      
      {isCreating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl border border-slate-200 my-8"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-slate-900">Add New Session</h2>
              <button onClick={() => setIsCreating(false)} className="text-slate-400 hover:text-red-500 font-bold transition-colors">Close</button>
            </div>

            <form onSubmit={handleCreateSession} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-sm font-bold text-slate-700 block mb-2">Course Name</label>
                  <input required type="text" value={newSession.course} onChange={e => setNewSession({...newSession, course: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-2">Day</label>
                  <select value={newSession.day} onChange={e => setNewSession({...newSession, day: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-2">Time</label>
                  <input required type="text" value={newSession.time} onChange={e => setNewSession({...newSession, time: e.target.value})} placeholder="e.g. 10:00 AM" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-2">Type</label>
                  <select value={newSession.type} onChange={e => setNewSession({...newSession, type: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none">
                    <option>Online</option>
                    <option>Offline</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-2">Room (If Offline)</label>
                  <input type="text" value={newSession.room} onChange={e => setNewSession({...newSession, room: e.target.value})} placeholder="e.g. Room 402" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none" />
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-bold text-slate-700 block mb-2">Tutor Name</label>
                  <input required type="text" value={newSession.tutor} onChange={e => setNewSession({...newSession, tutor: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none" />
                </div>
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all mt-4">
                {isSubmitting ? "Saving..." : "Save Session"}
              </button>
            </form>
          </motion.div>
        </div>
      )}

      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Master Schedule</h1>
          <p className="text-slate-500">Manage all institute classes and live sessions globally.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab("Active")}
              className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'Active' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Active
            </button>
            <button 
              onClick={() => setActiveTab("Completed")}
              className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'Completed' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Completed
            </button>
          </div>
          <button onClick={() => setIsCreating(true)} className="hidden sm:flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-200">
            <Plus className="w-4 h-4" /> Add Session
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="p-8 col-span-3 text-center text-slate-500 font-bold">Loading schedule...</div>
        ) : schedule.length === 0 ? (
          <div className="p-12 col-span-3 text-center bg-white rounded-[2rem] border border-slate-200 shadow-sm text-slate-500">
            <CalendarIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-lg font-bold text-slate-600">No {activeTab.toLowerCase()} sessions found</p>
            <p className="text-sm">Click "Add Session" to schedule a new class.</p>
          </div>
        ) : schedule.map((session, idx) => (
          <motion.div 
            key={session.id || idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`bg-white p-6 rounded-[2rem] shadow-sm border hover:shadow-md transition-all relative overflow-hidden ${activeTab === 'Completed' ? 'border-slate-200 border-l-4 border-l-emerald-500 opacity-75' : 'border-slate-200 border-l-4 border-l-indigo-500'}`}
          >
            <CalendarIcon className="absolute -right-6 -bottom-6 w-32 h-32 text-slate-50 opacity-50 pointer-events-none" />

            <div className="relative z-10">
              <div className={`text-xs font-bold mb-4 tracking-widest uppercase ${activeTab === 'Completed' ? 'text-emerald-600' : 'text-indigo-600'}`}>
                {session.day} {activeTab === 'Completed' && '(Completed)'}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{session.course}</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Clock className="w-4 h-4 text-slate-400" /> {session.time}
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <MapPin className="w-4 h-4 text-slate-400" /> {session.type} {session.room ? `• ${session.room}` : ''}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">{session.tutor}</span>
                <div className="flex items-center gap-3">
                  {activeTab === 'Active' && (
                    <button className="text-emerald-600 hover:underline text-xs font-bold" onClick={() => handleMarkCompleted(session.id)}>
                      Mark Completed
                    </button>
                  )}
                  <button className="text-red-500 hover:underline text-xs font-bold" onClick={async () => {
                    await supabase.from('schedules').delete().eq('id', session.id);
                    fetchSchedule();
                  }}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
