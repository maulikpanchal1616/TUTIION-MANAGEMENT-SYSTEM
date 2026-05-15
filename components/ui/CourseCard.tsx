"use client"

import { motion } from "framer-motion"
import { Clock, Star, Users, ArrowRight } from "lucide-react"
import { Card, CardContent } from "./Card"
import { Button } from "./Button"

interface CourseCardProps {
  title: string
  category: string
  level: string
  duration: string
  students: string
  rating: number
  price: string
  image?: string
}

export function CourseCard({ 
  title, 
  category, 
  level, 
  duration, 
  students, 
  rating, 
  price 
}: CourseCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="group overflow-hidden border-white/5 hover:border-indigo-500/50 transition-all duration-500 bg-slate-900/40 backdrop-blur-md h-full flex flex-col">
        <div className="relative h-52 bg-slate-800 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] to-transparent opacity-80" />
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="px-3 py-1 rounded-full glass text-[10px] font-bold uppercase tracking-wider text-indigo-300 border-indigo-500/20">
              {category}
            </span>
          </div>
          <div className="absolute bottom-4 left-6">
            <span className="text-xs font-medium text-slate-300 flex items-center gap-1">
              <Users className="w-3 h-3" /> {students} Students Enrolled
            </span>
          </div>
        </div>

        <CardContent className="p-8 flex flex-col flex-grow">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">{level}</span>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-bold text-white">{rating}</span>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-indigo-400 transition-colors">
            {title}
          </h3>

          <div className="flex items-center gap-4 text-slate-400 text-sm mb-8">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> {duration}
            </span>
          </div>

          <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500 uppercase font-bold tracking-tighter">Starting at</div>
              <div className="text-2xl font-bold text-white">{price}</div>
            </div>
            <Button variant="glass" size="sm" className="group/btn">
              Enroll Now
              <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
