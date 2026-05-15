"use client"

import { useEffect } from "react"
import { AlertOctagon, RotateCcw } from "lucide-react"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("Critical Global Error:", error)
  }, [error])

  return (
    <html lang="en" className="h-full antialiased">
      <body className="font-sans min-h-screen bg-slate-50 flex items-center justify-center p-6 text-slate-900">
        <div className="max-w-md w-full bg-white p-10 rounded-[2rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05),_0_0_0_1px_rgba(0,0,0,0.02)] text-center relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-red-500 rounded-full blur-[80px] opacity-20" />
          
          <div className="relative z-10">
            <div className="w-20 h-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-red-100">
              <AlertOctagon className="w-10 h-10" />
            </div>

            <h2 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">System Failure</h2>
            <p className="text-slate-500 font-medium mb-8 text-sm">
              A critical layout error occurred. Please refresh the entire application.
            </p>

            <button
              onClick={() => reset()}
              className="w-full flex items-center justify-center gap-2 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold transition-all shadow-md active:scale-95"
            >
              <RotateCcw className="w-5 h-5" /> Reload Application
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
