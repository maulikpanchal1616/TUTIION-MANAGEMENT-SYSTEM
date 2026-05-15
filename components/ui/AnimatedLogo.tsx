"use client"

import { useState, useRef, useCallback } from "react"
import Image from "next/image"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"

interface AnimatedLogoProps {
  /** Size variant: 'sm' for navbar, 'md' for cards, 'lg' for hero, 'xl' for splash */
  size?: "sm" | "md" | "lg" | "xl"
  /** Whether to show the text alongside the logo */
  showText?: boolean
  /** Whether to enable 3D tilt on hover */
  enableTilt?: boolean
  /** Whether to enable the floating animation */
  enableFloat?: boolean
  /** Whether to show the glow effect */
  enableGlow?: boolean
  /** Custom className for the container */
  className?: string
}

const sizeMap = {
  sm: { container: "w-10 h-10", image: 40, text: "text-xl", glow: "w-14 h-14" },
  md: { container: "w-16 h-16", image: 64, text: "text-2xl", glow: "w-20 h-20" },
  lg: { container: "w-28 h-28", image: 112, text: "text-4xl", glow: "w-36 h-36" },
  xl: { container: "w-40 h-40", image: 160, text: "text-5xl", glow: "w-48 h-48" },
}

export const AnimatedLogo = ({
  size = "md",
  showText = false,
  enableTilt = true,
  enableFloat = true,
  enableGlow = true,
  className = "",
}: AnimatedLogoProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  // Mouse tracking for 3D tilt
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Spring-based smooth rotation
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), {
    stiffness: 150,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), {
    stiffness: 150,
    damping: 20,
  })

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current || !enableTilt) return
      const rect = containerRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      mouseX.set(x)
      mouseY.set(y)
    },
    [mouseX, mouseY, enableTilt]
  )

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }, [mouseX, mouseY])

  const config = sizeMap[size]

  return (
    <div
      className={`flex items-center gap-3 group ${className}`}
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Logo Container with 3D Effects */}
      <div className="relative" style={{ perspective: "800px" }}>
        {/* Glow Effect */}
        {enableGlow && (
          <motion.div
            className={`absolute inset-0 m-auto ${config.glow} rounded-full`}
            animate={{
              opacity: isHovered ? [0.4, 0.7, 0.4] : [0.1, 0.25, 0.1],
              scale: isHovered ? [1, 1.3, 1] : [1, 1.1, 1],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              background:
                "radial-gradient(circle, rgba(21, 101, 192, 0.4) 0%, rgba(0, 137, 123, 0.2) 50%, transparent 70%)",
              filter: "blur(12px)",
            }}
          />
        )}

        {/* 3D Logo Image */}
        <motion.div
          className={`relative ${config.container} cursor-pointer`}
          style={{
            transformStyle: "preserve-3d",
            rotateX: enableTilt ? rotateX : 0,
            rotateY: enableTilt ? rotateY : 0,
          }}
          animate={
            enableFloat
              ? {
                  y: [0, -6, 0],
                }
              : undefined
          }
          transition={
            enableFloat
              ? {
                  y: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }
              : undefined
          }
          whileHover={{
            scale: 1.08,
            transition: { type: "spring", stiffness: 300, damping: 15 },
          }}
          whileTap={{
            scale: 0.95,
            rotateZ: -5,
            transition: { type: "spring", stiffness: 400, damping: 10 },
          }}
        >
          {/* Reflection / Shadow Layer */}
          <motion.div
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/10 blur-md"
            style={{
              width: "80%",
              height: "8px",
            }}
            animate={{
              scaleX: isHovered ? 1.2 : 1,
              opacity: isHovered ? 0.15 : 0.1,
            }}
            transition={{ type: "spring", stiffness: 200 }}
          />

          {/* Image with Drop Shadow */}
          <Image
            src="/images/logo.png"
            alt="Knowledge Group Tuition Logo"
            width={config.image}
            height={config.image}
            className="relative z-10 drop-shadow-lg select-none pointer-events-none object-contain"
            style={{
              filter: isHovered
                ? "drop-shadow(0 8px 24px rgba(21, 101, 192, 0.35))"
                : "drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15))",
              transition: "filter 0.3s ease",
            }}
            priority
          />

          {/* Shine Overlay on Hover */}
          <motion.div
            className="absolute inset-0 z-20 rounded-full overflow-hidden pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.5) 45%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.5) 55%, transparent 60%)",
              }}
              animate={
                isHovered
                  ? { x: ["-100%", "200%"] }
                  : { x: "-100%" }
              }
              transition={{
                duration: 0.8,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Text alongside logo */}
      {showText && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="flex flex-col border-l-2 border-slate-200/50 pl-3 sm:pl-4 py-1"
        >
          <span className={`text-[8px] sm:text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-0.5 leading-tight ${size === 'sm' ? 'hidden sm:block' : ''}`}>
            Learn for future, not for certificate
          </span>
          <span
            className={`${config.text} font-black tracking-tight leading-none`}
          >
            <span className="text-[#1565C0]">નોલેજ</span>
          </span>
          <span className="text-[10px] sm:text-xs font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded mt-1 self-start shadow-sm whitespace-nowrap">
            પર્સનલ & ગ્રુપ ટ્યુશન
          </span>
        </motion.div>
      )}
    </div>
  )
}

/** 
 * Splash/Loading variant — used for full-screen loading states.
 * Shows the logo with entrance animation, pulse, and ring effects.
 */
export const LogoSplash = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center gap-8">
      {/* Ambient background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(21,101,192,0.15) 0%, rgba(0,137,123,0.08) 40%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Expanding ring animation */}
      <div className="relative">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 m-auto w-32 h-32 rounded-full border-2 border-[#1565C0]/30"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              scale: [0.8, 2.5],
              opacity: [0.6, 0],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeOut",
            }}
          />
        ))}

        {/* Main Logo */}
        <motion.div
          initial={{ scale: 0, rotateY: -180, opacity: 0 }}
          animate={{ scale: 1, rotateY: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 80,
            damping: 15,
            duration: 1.2,
          }}
          style={{ perspective: "600px" }}
        >
          <motion.div
            animate={{
              rotateY: [0, 360],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <Image
              src="/images/logo.png"
              alt="Knowledge Group Tuition"
              width={160}
              height={90}
              className="relative z-10 drop-shadow-[0_0_40px_rgba(21,101,192,0.5)] select-none object-contain"
              priority
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-center relative z-10 flex flex-col items-center"
      >
        <span className="text-[10px] text-slate-400 tracking-[0.2em] uppercase mb-2">
          Learn for future, not for certificate
        </span>
        <h2 className="text-4xl font-black text-white tracking-tight mb-2">
          <span className="text-[#42A5F5]">નોલેજ</span>
        </h2>
        <span className="text-sm font-bold text-slate-800 bg-[#42A5F5] px-3 py-1 rounded-full mt-1 mb-4 shadow-lg">
          પર્સનલ & ગ્રુપ ટ્યુશન
        </span>
        <motion.p
          className="text-slate-400 text-xs font-bold tracking-widest uppercase mt-4"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Loading...
        </motion.p>
      </motion.div>
    </div>
  )
}
