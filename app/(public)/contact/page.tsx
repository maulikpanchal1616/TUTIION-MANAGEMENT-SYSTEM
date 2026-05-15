"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  MessageSquare,
  User,
  BookOpen,
  GraduationCap,
  Plus,
  Minus
} from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Card, CardContent } from "@/components/ui/Card"

const faqs = [
  {
    question: "How do I enroll in a course?",
    answer: "Enrolling is easy! You can either fill out the inquiry form on this page, or visit our office for a direct consultation. Once your eligibility is verified, you can proceed with the payment to secure your seat."
  },
  {
    question: "What are the office timings?",
    answer: "Our administrative office is open from Monday to Saturday, 9:00 AM to 7:00 PM. Sunday is reserved for special mock examinations and scheduled parent-teacher meetings."
  },
  {
    question: "Do you offer online classes?",
    answer: "Yes, we offer a hybrid learning model. Students can choose between physical classroom sessions, live online classes, or a combination of both depending on their location and preference."
  },
  {
    question: "Is there a scholarship program?",
    answer: "Absolutely. We conduct the 'Knowledge Merit Test' twice a year. High-performing students can earn up to 100% tuition fee waivers based on their performance."
  }
]

export default function ContactPage() {
  const [step, setStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const handleNext = () => setStep(s => s + 1)
  const handleBack = () => setStep(s => s - 1)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto perspective-1000">
      {/* Background Ambient Glows */}
      <div className="fixed top-0 inset-x-0 h-screen overflow-hidden pointer-events-none z-[-1]">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full bg-indigo-500/5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-purple-500/5 blur-[120px]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* Left: Contact Info & Map */}
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
              Get in <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-md">
              Have questions about our programs or admissions? We're here to help 
              you navigate your educational journey.
            </p>
          </motion.div>

          <div className="space-y-6 perspective-1000">
            {[
              { icon: Phone, title: "Call Us", detail: "+1 (555) 000-1234", sub: "Mon-Sat, 9am-7pm" },
              { icon: Mail, title: "Email Us", detail: "admissions@knowledgeui.edu", sub: "Response within 24 hours" },
              { icon: MapPin, title: "Visit Us", detail: "123 Education Plaza, Tech District", sub: "San Francisco, CA 94103" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, rotateX: 30, y: 20 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                transition={{ delay: i * 0.1, type: "spring" }}
                whileHover={{ scale: 1.02, rotateX: 5, rotateY: -5 }}
                className="flex gap-6 p-6 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 group"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500 shrink-0">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{item.title}</h4>
                  <div className="text-xl font-black text-slate-900 mb-1">{item.detail}</div>
                  <div className="text-sm font-medium text-slate-500">{item.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interactive Map with 3D Effect */}
          <motion.div 
            whileHover={{ rotateX: 2, rotateY: -2, z: 20 }}
            className="relative h-80 rounded-[2.5rem] overflow-hidden bg-white border border-slate-200 shadow-lg"
            style={{ transformStyle: "preserve-3d" }}
          >
            <iframe 
              width="100%" 
              height="100%" 
              frameBorder="0" 
              scrolling="no" 
              marginHeight={0} 
              marginWidth={0} 
              src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=San%20Francisco+(Knowledge%20Group%20Tuition)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
              className="absolute inset-0 z-10 w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
            ></iframe>
            {/* Animated Mesh background behind map while loading */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_var(--color-indigo-100)_0%,_transparent_70%)] opacity-50" />
          </motion.div>
        </div>

        {/* Right: Multi-step Form */}
        <div className="relative perspective-1000">
          <div className="sticky top-32">
            <motion.div
               initial={{ opacity: 0, rotateY: 30, z: -100 }}
               animate={{ opacity: 1, rotateY: 0, z: 0 }}
               transition={{ duration: 0.8, type: "spring" }}
            >
              <Card className="p-8 md:p-12 bg-white rounded-[3rem] border border-slate-200 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden">
                <div className="absolute top-0 left-0 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500" style={{ width: `${(step / 3) * 100}%` }} />
                
                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                    >
                      <div className="flex justify-between items-center mb-10">
                        <div>
                          <h2 className="text-3xl font-black text-slate-900">Admission Inquiry</h2>
                          <p className="text-sm font-bold text-indigo-600 uppercase tracking-widest mt-2">Step {step} of 3</p>
                        </div>
                        <div className="w-14 h-14 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-black text-xl shadow-inner">
                          {step}
                        </div>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        {step === 1 && (
                          <motion.div 
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                          >
                            <div className="space-y-2">
                              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                <User className="w-4 h-4 text-indigo-500" /> Full Name
                              </label>
                              <input 
                                type="text" 
                                placeholder="John Doe"
                                className="w-full bg-white border border-slate-200 rounded-2xl py-4 px-6 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium shadow-sm"
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                <Mail className="w-4 h-4 text-indigo-500" /> Email Address
                              </label>
                              <input 
                                type="email" 
                                placeholder="john@example.com"
                                className="w-full bg-white border border-slate-200 rounded-2xl py-4 px-6 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium shadow-sm"
                                required
                              />
                            </div>
                          </motion.div>
                        )}

                        {step === 2 && (
                          <motion.div 
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                          >
                            <div className="space-y-2">
                              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                <BookOpen className="w-4 h-4 text-indigo-500" /> Preferred Course
                              </label>
                              <select className="w-full bg-white border border-slate-200 rounded-2xl py-4 px-6 text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all appearance-none font-medium shadow-sm cursor-pointer">
                                <option>Advanced Physics</option>
                                <option>Pure Mathematics</option>
                                <option>Computer Science</option>
                                <option>Organic Chemistry</option>
                              </select>
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                <GraduationCap className="w-4 h-4 text-indigo-500" /> Current Grade
                              </label>
                              <input 
                                type="text" 
                                placeholder="e.g. Grade 12"
                                className="w-full bg-white border border-slate-200 rounded-2xl py-4 px-6 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium shadow-sm"
                              />
                            </div>
                          </motion.div>
                        )}

                        {step === 3 && (
                          <motion.div 
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                          >
                            <div className="space-y-2">
                              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                <MessageSquare className="w-4 h-4 text-indigo-500" /> Your Message
                              </label>
                              <textarea 
                                rows={4}
                                placeholder="Tell us about your goals..."
                                className="w-full bg-white border border-slate-200 rounded-2xl py-4 px-6 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium shadow-sm resize-none"
                              />
                            </div>
                          </motion.div>
                        )}

                        <div className="flex gap-4 pt-6">
                          {step > 1 && (
                            <button type="button" onClick={handleBack} className="w-full h-14 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95">
                              <ChevronLeft className="w-5 h-5" /> Back
                            </button>
                          )}
                          {step < 3 ? (
                            <button type="button" onClick={handleNext} className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-[0_8px_30px_rgb(99,102,241,0.3)] active:scale-95 group">
                              Next Step <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                          ) : (
                            <button type="submit" className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-[0_8px_30px_rgb(99,102,241,0.3)] active:scale-95 group">
                              Submit Inquiry <Send className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                            </button>
                          )}
                        </div>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9, rotateY: 180 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      transition={{ type: "spring", duration: 0.8 }}
                      className="text-center py-12"
                    >
                      <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-green-500 mx-auto mb-8 shadow-[0_0_40px_rgba(34,197,94,0.2)]">
                        <CheckCircle2 className="w-14 h-14" />
                      </div>
                      <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Inquiry Received!</h2>
                      <p className="text-slate-500 mb-10 font-medium leading-relaxed max-w-sm mx-auto">
                        Thank you for reaching out. Our admissions counselor will 
                        contact you within the next 24 working hours.
                      </p>
                      <button 
                        onClick={() => { setIsSubmitted(false); setStep(1); }}
                        className="h-14 px-8 bg-slate-900 hover:bg-indigo-600 text-white rounded-2xl font-bold transition-all shadow-md active:scale-95"
                      >
                        Send Another Inquiry
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="mt-40 perspective-1000">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Frequently Asked <span className="text-gradient">Questions</span></h2>
          <p className="text-slate-500 font-medium text-lg">Everything you need to know about the admission process.</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, rotateX: -20, y: 20 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring" }}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <button 
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full text-left p-8 transition-all flex justify-between items-center group hover:bg-slate-50"
              >
                <span className="text-lg font-black text-slate-900 group-hover:text-indigo-600 transition-colors pr-8 leading-tight">{faq.question}</span>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${openFaq === i ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600'}`}>
                  {openFaq === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8 text-slate-500 font-medium leading-relaxed">
                      <div className="pt-4 border-t border-slate-100">
                        {faq.answer}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
