"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { 
  GraduationCap, 
  Globe, 
  MessageSquare, 
  Send, 
  Share2, 
  Mail, 
  Phone, 
  MapPin,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/Button"

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Platform: [
      { name: "Features", href: "/features" },
      { name: "Courses", href: "/courses" },
      { name: "Pricing", href: "/pricing" },
      { name: "Student App", href: "/student" },
    ],
    Company: [
      { name: "About Us", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Blog", href: "/blog" },
      { name: "Contact", href: "/contact" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
    ]
  }

  const socialLinks = [
    { icon: MessageSquare, href: "#", color: "hover:text-blue-400" },
    { icon: Globe, href: "#", color: "hover:text-white" },
    { icon: Send, href: "#", color: "hover:text-blue-600" },
    { icon: Share2, href: "#", color: "hover:text-pink-500" },
  ]

  return (
    <footer className="relative bg-[#020617] border-t border-white/5 pt-20 pb-10 px-6 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute bottom-0 right-0 w-[40%] h-[40%] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 left-0 w-[30%] h-[30%] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                <GraduationCap className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                KNOWLEDGE<span className="text-indigo-400">UI</span>
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Empowering the next generation of learners through a seamless, 
              modern, and data-driven tuition management experience.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -3 }}
                  className={cn("p-2 rounded-lg bg-white/5 border border-white/5 text-slate-400 transition-colors", social.color)}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-bold mb-6">{title}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-slate-400 hover:text-indigo-400 transition-colors text-sm flex items-center group"
                    >
                      <ArrowRight className="w-3 h-3 mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter Column */}
          <div className="space-y-6">
            <h4 className="text-white font-bold">Stay Updated</h4>
            <p className="text-sm text-slate-400">
              Subscribe to our newsletter for the latest educational insights and platform updates.
            </p>
            <div className="flex flex-col gap-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                />
              </div>
              <Button variant="primary" className="w-full">Subscribe</Button>
            </div>
          </div>
        </div>

        {/* Contact Info Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-10 border-y border-white/5 mb-10">
          <div className="flex items-center gap-3 text-slate-400 text-sm">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Phone className="w-4 h-4" />
            </div>
            +1 (555) 000-0000
          </div>
          <div className="flex items-center gap-3 text-slate-400 text-sm">
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <Mail className="w-4 h-4" />
            </div>
            hello@knowledgeui.edu
          </div>
          <div className="flex items-center gap-3 text-slate-400 text-sm">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <MapPin className="w-4 h-4" />
            </div>
            123 Education St, Innovation Hub
          </div>
        </div>

        {/* Copyright Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-xs">
          <p>© {currentYear} KnowledgeUI Platforms Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            <span className="flex items-center gap-1">
              Made with <span className="text-red-500">❤️</span> for Educators
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Utility import fix for Footer
import { cn } from "@/lib/utils"
