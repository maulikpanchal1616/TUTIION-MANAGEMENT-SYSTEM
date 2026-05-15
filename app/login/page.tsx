"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/utils/supabase/client"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { 
  Mail, 
  Lock, 
  ArrowRight, 
  Globe, 
  Command, 
  GraduationCap,
  ChevronLeft,
  Sparkles,
  Loader2
} from "lucide-react"
import { Button } from "@/components/ui/Button"
import { AnimatedLogo } from "@/components/ui/AnimatedLogo"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const router = useRouter()
  const supabase = createClient()

  // STRICT SECURITY OVERRIDE:
  // If the user lands on the /login page, we actively destroy their existing session.
  // This guarantees that the login screen always acts as a secure boundary and prevents
  // backdoor access if someone leaves the computer.
  useEffect(() => {
    supabase.auth.signOut()
  }, [supabase])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (authError) throw authError

      const role = data.user.user_metadata?.role
      router.push(role === 'admin' ? '/admin' : '/student')
      router.refresh()
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row overflow-hidden font-sans">
      
      {/* Left Side: Branding & Image (Hidden on Mobile) */}
      <motion.div 
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="hidden lg:flex lg:w-1/2 relative bg-indigo-600 overflow-hidden items-center justify-center p-20"
      >
        {/* Abstract Background Glows */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-700 via-transparent to-purple-800/50" />
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 blur-[120px] rounded-full animate-pulse-slow" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-purple-400/20 blur-[120px] rounded-full animate-pulse-slow" />

        <div className="relative z-10 space-y-12 max-w-lg">
          <Link href="/" className="inline-block group">
            <AnimatedLogo
              size="lg"
              showText={false}
              enableTilt={true}
              enableFloat={true}
              enableGlow={true}
            />
          </Link>

          <div className="space-y-6">
            <h2 className="text-5xl font-black text-white leading-tight tracking-tight">
              Unlock Your <br/>
              <span className="text-indigo-200">Academic Potential.</span>
            </h2>
            <p className="text-indigo-100/80 text-lg leading-relaxed font-medium">
              Join 10,000+ students already mastering their subjects with 
              our premium AI-driven learning platform.
            </p>
          </div>

          <div className="relative group perspective-1000">
             <div className="absolute inset-0 bg-white/20 blur-[60px] group-hover:bg-white/30 transition-all duration-700" />
             <div className="bg-white/10 backdrop-blur-md rounded-[2.5rem] p-4 relative border border-white/20 rotate-y-12 group-hover:rotate-y-0 transition-transform duration-700 shadow-2xl">
               <Image 
                src="/images/login.png" 
                alt="Student Success" 
                width={500} 
                height={500} 
                className="rounded-[2rem] shadow-2xl"
              />
             </div>
          </div>
        </div>
      </motion.div>

      {/* Right Side: Login Form */}
      <motion.div 
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative bg-slate-50"
      >
        {/* Back Button */}
        <Link 
          href="/" 
          className="absolute top-8 left-8 lg:left-12 flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors font-bold text-sm group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </Link>

        <div className="w-full max-w-md space-y-10 mt-16 lg:mt-0">
          <div className="text-center lg:text-left space-y-3">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Student Login</h1>
            <p className="text-slate-500 font-medium">Welcome back! Please enter your details.</p>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-bold flex items-center gap-3 shadow-sm">
               <Lock className="w-5 h-5 shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400" /> Email Address
              </label>
              <div className="relative group">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-white border border-slate-200 rounded-2xl py-4 px-6 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm font-medium"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-slate-400" /> Password
                </label>
                <Link href="#" className="text-xs font-bold text-indigo-600 hover:text-indigo-700">Forgot password?</Link>
              </div>
              <div className="relative group">
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border border-slate-200 rounded-2xl py-4 px-6 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm font-medium"
                  required
                />
              </div>
            </div>

            <div className="flex items-center gap-3 group cursor-pointer">
               <div className="w-5 h-5 rounded border border-slate-300 bg-white flex items-center justify-center group-hover:border-indigo-500 transition-colors">
                 <div className="w-3 h-3 bg-indigo-600 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity" />
               </div>
               <span className="text-sm text-slate-600 font-bold">Remember me for 30 days</span>
            </div>

            <button 
              type="submit"
              className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-[0_8px_30px_rgb(99,102,241,0.3)] hover:-translate-y-0.5 active:scale-95 disabled:opacity-70 group" 
              disabled={loading}
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                <>
                  Sign In to Dashboard
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-slate-500 text-sm font-medium">
            Don't have an account?{" "}
            <Link href="/contact" className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors">
              Request Admission
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
