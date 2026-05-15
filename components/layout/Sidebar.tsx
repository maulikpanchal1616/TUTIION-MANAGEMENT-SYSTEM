"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { createClient } from "@/utils/supabase/client"
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Calendar, 
  Settings, 
  LogOut,
  GraduationCap,
  FileText,
  CheckCircle2,
  Award,
  X
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  role: "admin" | "student"
  isOpen?: boolean
  setIsOpen?: (isOpen: boolean) => void
}

export const Sidebar = ({ role, isOpen = false, setIsOpen }: SidebarProps) => {
  const pathname = usePathname()
  const router = useRouter()

  const adminLinks = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Students", href: "/admin/students", icon: Users },
    { name: "Courses", href: "/admin/courses", icon: BookOpen },
    { name: "Schedule", href: "/admin/schedule", icon: Calendar },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ]

  const studentLinks = [
    { name: "My Dashboard", href: "/student", icon: LayoutDashboard },
    { name: "Online Tests", href: "/student/tests", icon: Award },
    { name: "Attendance", href: "/student/attendance", icon: CheckCircle2 },
    { name: "My Courses", href: "/student/courses", icon: BookOpen },
    { name: "Homework", href: "/student/homework", icon: FileText },
    { name: "Class Schedule", href: "/student/schedule", icon: Calendar },
    { name: "Reports", href: "/student/reports", icon: Users },
    { name: "Settings", href: "/student/settings", icon: Settings },
  ]

  const links = role === "admin" ? adminLinks : studentLinks

  return (
    <aside 
      className={cn(
        "w-72 h-screen fixed left-0 top-0 border-r border-slate-100 bg-white flex flex-col p-6 lg:p-8 z-50 transition-transform duration-300 ease-in-out lg:translate-x-0 overflow-y-auto",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex items-center justify-between mb-12 px-2">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100 shrink-0">
            <GraduationCap className="text-white w-7 h-7" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-slate-900 leading-none">
              KNOWLEDGE<span className="text-indigo-600">UI</span>
            </span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Education Pro</span>
          </div>
        </div>
        
        {/* Mobile Close Button */}
        {setIsOpen && (
          <button 
            className="lg:hidden p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            onClick={() => setIsOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1.5">
        {links.map((link) => {
          const isActive = pathname === link.href || 
            (link.href !== '/admin' && link.href !== '/student' && pathname.startsWith(link.href));
            
          return (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen && setIsOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] group relative",
                isActive 
                  ? "bg-white shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100" 
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute left-[-8px] w-1.5 h-8 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full shadow-glow"
                />
              )}
              <link.icon className={cn(
                "w-5 h-5 shrink-0 transition-transform duration-400 ease-out group-hover:scale-110",
                isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-indigo-600"
              )} />
              <span className={cn(
                "text-sm tracking-tight transition-all duration-300 whitespace-nowrap",
                isActive ? "font-bold text-gradient" : "font-medium"
              )}>{link.name}</span>
            </Link>
          )
        })}
      </nav>

      <div className="pt-8 mt-4 border-t border-slate-100 space-y-4 shrink-0">
        <div className="bg-slate-50 rounded-2xl p-4 mb-6">
           <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold shrink-0">
                 {role === 'admin' ? 'AD' : 'ST'}
              </div>
              <div className="flex flex-col overflow-hidden">
                 <span className="text-xs font-bold text-slate-900 truncate">{role === 'admin' ? 'Admin User' : 'Student'}</span>
                 <span className="text-[10px] text-slate-500 truncate">{role === 'admin' ? 'Premium Plan' : 'Active Account'}</span>
              </div>
           </div>
        </div>
        <button 
          onClick={async () => {
            const supabase = createClient()
            await supabase.auth.signOut()
            router.push('/login')
            router.refresh()
          }}
          className="flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all duration-300 w-full group shrink-0"
        >
          <LogOut className="w-5 h-5 shrink-0 transition-transform group-hover:-translate-x-1" />
          <span className="text-sm font-bold">Logout Session</span>
        </button>
      </div>
    </aside>
  )
}
