"use client"

import { motion } from "framer-motion"
import { Calendar, Clock, Video, MapPin } from "lucide-react"

export default function StudentSchedulePage() {
  const schedule = [
    { day: "Monday", time: "10:00 AM - 11:30 AM", course: "Advanced Physics", type: "Online", tutor: "Prof. Liam", room: "Zoom Link" },
    { day: "Tuesday", time: "02:00 PM - 03:30 PM", course: "Organic Chemistry", type: "Offline", tutor: "Dr. Sarah", room: "Room 402" },
    { day: "Wednesday", time: "09:00 AM - 10:30 AM", course: "Calculus II", type: "Online", tutor: "Prof. John", room: "Google Meet" },
    { day: "Thursday", time: "11:00 AM - 12:30 PM", course: "World History", type: "Offline", tutor: "Mr. Davis", room: "Room 105" },
    { day: "Friday", time: "01:00 PM - 02:30 PM", course: "Computer Science", type: "Online", tutor: "Mrs. Smith", room: "Zoom Link" }
  ]

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Weekly Schedule</h1>
          <p className="text-slate-500">Your upcoming classes and live sessions.</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl font-bold text-sm">
          <Calendar className="w-4 h-4" /> This Week
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {schedule.map((session, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200 border-l-4 border-l-indigo-500 hover:shadow-md transition-all"
          >
            <div className="text-xs font-bold text-indigo-600 mb-4 tracking-widest uppercase">{session.day}</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{session.course}</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Clock className="w-4 h-4 text-slate-400" /> {session.time}
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                {session.type === 'Online' ? <Video className="w-4 h-4 text-slate-400" /> : <MapPin className="w-4 h-4 text-slate-400" />}
                {session.type} • {session.room}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">{session.tutor}</span>
              <button className="px-4 py-2 bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded-xl text-xs font-bold transition-colors">
                {session.type === 'Online' ? 'Join Link' : 'Details'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
