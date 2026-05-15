"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/Sidebar"
import { Menu, X } from "lucide-react"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900" style={{ 
      //@ts-ignore
      '--background': '#f8fafc',
      '--foreground': '#0f172a',
      '--border': '#e2e8f0',
      '--muted': '#f1f5f9',
      '--muted-foreground': '#64748b',
      '--card': '#ffffff',
    }}>
      <Sidebar role="admin" isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="flex-1 lg:ml-72 w-full">
        <header className="h-20 border-b border-slate-200 flex items-center justify-between px-6 lg:px-10 bg-white sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-semibold text-slate-800 hidden sm:block">Admin Control Center</h2>
            <h2 className="text-lg font-semibold text-slate-800 sm:hidden">Admin</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold shadow-lg shadow-slate-200">
              AD
            </div>
          </div>
        </header>
        <main className="p-6 lg:p-10 w-full overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  )
}
