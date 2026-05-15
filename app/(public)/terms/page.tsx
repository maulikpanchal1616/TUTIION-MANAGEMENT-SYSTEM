"use client"

import { motion } from "framer-motion"

export default function TermsOfServicePage() {
  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto min-h-screen">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Terms of Service</h1>
        <p className="text-slate-500 mb-10">Last updated: {new Date().toLocaleDateString()}</p>
        
        <div className="prose prose-slate prose-lg max-w-none text-slate-700">
          <p>Welcome to KnowledgeUI. By accessing our platform, you agree to be bound by these Terms of Service and to use the site in accordance with these Terms.</p>
          
          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. Acceptance of Terms</h2>
          <p>By registering for, accessing, browsing, or using the KnowledgeUI platform, you acknowledge that you have read, understood, and agree to be bound by the following terms and conditions.</p>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. Educational Accounts</h2>
          <p>You must be a registered student, parent, or authorized faculty member to use the secure portions of this platform. You are entirely responsible for maintaining the confidentiality of your password and account.</p>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. Code of Conduct</h2>
          <p>Users are expected to maintain academic integrity and a respectful environment. Any harassment, sharing of inappropriate content, or unauthorized sharing of proprietary educational materials will result in immediate account termination.</p>
          
          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">4. Intellectual Property</h2>
          <p>All study materials, video lectures, and PDF notes provided on the KnowledgeUI platform are the exclusive intellectual property of the institution. They may not be reproduced, distributed, or transmitted without prior written permission.</p>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">5. Modifications to Service</h2>
          <p>We reserve the right at any time to modify or discontinue, temporarily or permanently, the platform (or any part thereof) with or without notice.</p>
        </div>
      </motion.div>
    </div>
  )
}
