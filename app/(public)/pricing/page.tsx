"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/Button"

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      price: "$29",
      period: "/month",
      features: ["Up to 50 Students", "Basic Analytics", "Homework Tracking", "Email Support"],
      isPopular: false
    },
    {
      name: "Professional",
      price: "$99",
      period: "/month",
      features: ["Up to 500 Students", "Advanced Analytics", "Automated Grading", "Priority Support", "Custom Domain"],
      isPopular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      features: ["Unlimited Students", "White-label Solution", "API Access", "Dedicated Success Manager", "24/7 Phone Support"],
      isPopular: false
    }
  ]

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
          Simple, <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-purple-600">Transparent</span> Pricing
        </h1>
        <p className="text-xl text-slate-500 font-medium">Choose the perfect plan for your institution's needs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`relative bg-white p-8 rounded-3xl border ${plan.isPopular ? 'border-indigo-500 shadow-xl shadow-indigo-500/10 scale-105 z-10' : 'border-slate-200 shadow-sm'} flex flex-col`}
          >
            {plan.isPopular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
                Most Popular
              </div>
            )}
            <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
            <div className="mb-6">
              <span className="text-5xl font-black text-slate-900">{plan.price}</span>
              <span className="text-slate-500 font-medium">{plan.period}</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
            <Button variant={plan.isPopular ? 'primary' : 'outline'} className="w-full">
              Get Started
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
