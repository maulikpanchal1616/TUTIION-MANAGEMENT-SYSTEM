"use client"

import { motion } from "framer-motion"

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto min-h-screen">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Privacy Policy</h1>
        <p className="text-slate-500 mb-10">Last updated: {new Date().toLocaleDateString()}</p>
        
        <div className="prose prose-slate prose-lg max-w-none text-slate-700">
          <p>At KnowledgeUI, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our platform.</p>
          
          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. Information We Collect</h2>
          <p>We may collect information about you in a variety of ways, including:</p>
          <ul className="list-disc pl-6 space-y-2 my-4">
            <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, shipping address, email address, and telephone number.</li>
            <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the platform, such as your IP address, browser type, and operating system.</li>
            <li><strong>Financial Data:</strong> Financial information required to process tuition payments, managed securely by our payment partners.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. Use of Your Information</h2>
          <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized educational experience. We use information to:</p>
          <ul className="list-disc pl-6 space-y-2 my-4">
            <li>Create and manage your student or admin account.</li>
            <li>Process your tuition payments and refunds.</li>
            <li>Deliver targeted educational content and homework.</li>
            <li>Monitor attendance and academic progress.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. Security of Your Information</h2>
          <p>We use enterprise-grade Row Level Security (RLS) in our Supabase databases to ensure that your data is completely isolated and secure. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.</p>
          
          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">4. Contact Us</h2>
          <p>If you have questions or comments about this Privacy Policy, please contact us at: <a href="mailto:privacy@knowledgeui.edu" className="text-indigo-600 hover:underline">privacy@knowledgeui.edu</a>.</p>
        </div>
      </motion.div>
    </div>
  )
}
