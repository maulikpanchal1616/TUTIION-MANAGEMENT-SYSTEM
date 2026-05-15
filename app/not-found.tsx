import Link from 'next/link'
import { ArrowLeft, BookX } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 text-center relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-50 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-50 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 rotate-12 hover:rotate-0 transition-all duration-300 shadow-sm border border-indigo-100">
            <BookX className="w-12 h-12" />
          </div>
          
          <h1 className="text-6xl font-black text-slate-900 mb-4 tracking-tight">404</h1>
          <h2 className="text-2xl font-bold text-slate-800 mb-3">Page Not Found</h2>
          <p className="text-slate-500 mb-8 font-medium">
            Oops! It looks like this page wandered off syllabus. We couldn't find the lesson or portal you're looking for.
          </p>
          
          <div className="space-y-4">
            <Link 
              href="/"
              className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all hover:-translate-y-0.5 active:scale-95 shadow-md"
            >
              <ArrowLeft className="w-5 h-5" /> Return to Homepage
            </Link>
            
            <Link 
              href="/login"
              className="w-full flex items-center justify-center gap-2 py-4 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-2xl font-bold transition-all border border-slate-200"
            >
              Go to Login Portal
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
