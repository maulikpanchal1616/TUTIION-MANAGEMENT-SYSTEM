"use client"

import { motion } from "framer-motion"

export default function CookiePolicyPage() {
  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto min-h-screen">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Cookie Policy</h1>
        <p className="text-slate-500 mb-10">Last updated: {new Date().toLocaleDateString()}</p>
        
        <div className="prose prose-slate prose-lg max-w-none text-slate-700">
          <p>This Cookie Policy explains how KnowledgeUI uses cookies and similar technologies to recognize you when you visit our platform.</p>
          
          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">What are cookies?</h2>
          <p>Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by online service providers to facilitate and help to make the interaction between users and websites faster and easier, as well as to provide reporting information.</p>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Why do we use cookies?</h2>
          <p>We use first and third-party cookies for several reasons. Some cookies are required for technical reasons in order for our platform to operate securely (such as maintaining your login session), and we refer to these as "essential" or "strictly necessary" cookies.</p>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Types of cookies we use</h2>
          <ul className="list-disc pl-6 space-y-2 my-4">
            <li><strong>Authentication Cookies:</strong> Used by Supabase to verify your identity and ensure you are logged into the correct student or admin portal.</li>
            <li><strong>Session Cookies:</strong> Used to track your active state across the platform, such as your progress in an online test.</li>
            <li><strong>Preference Cookies:</strong> Used to remember your interface preferences, such as theme settings.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">How can I control cookies?</h2>
          <p>You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences in your web browser. Note that if you choose to reject essential cookies, your access to secure areas of our platform (like your dashboard) will be severely restricted.</p>
        </div>
      </motion.div>
    </div>
  )
}
