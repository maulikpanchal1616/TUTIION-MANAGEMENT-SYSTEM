"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"
import { AlertOctagon, RotateCcw, Home } from "lucide-react"
import Link from "next/link"

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Application Error Caught:", error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white p-10 rounded-[2rem] shadow-premium border border-slate-200 text-center relative overflow-hidden"
      >
        {/* Decorative Background */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-red-500 rounded-full blur-[80px] opacity-20" />

        <div className="relative z-10">
          <div className="w-20 h-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-red-100">
            <AlertOctagon className="w-10 h-10" />
          </div>

          <h2 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Something went wrong</h2>
          <p className="text-slate-500 font-medium mb-8 text-sm">
            We've encountered an unexpected error. Our team has been notified. Please try refreshing the page.
          </p>

          <div className="space-y-3">
            <button
              onClick={() => reset()}
              className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
            >
              <RotateCcw className="w-5 h-5" /> Try Again
            </button>
            <Link 
              href="/"
              className="w-full flex items-center justify-center gap-2 py-4 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl font-bold transition-all border border-slate-200 hover:-translate-y-0.5 active:scale-95"
            >
              <Home className="w-5 h-5" /> Return Home
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
