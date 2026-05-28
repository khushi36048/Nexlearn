'use client'
import { motion } from 'framer-motion'
import type { Transition } from 'framer-motion'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
}

const tile = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 260,
      damping: 22
    }
  }
}

const hoverTransition: Transition = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 20
}

export function BentoGrid({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-auto"
    >
      {children}
    </motion.div>
  )
}

export function BentoTile({
  children,
  className = ''
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.article
      variants={tile}
      whileHover={{
        scale: 1.015,
        transition: hoverTransition
      }}
      className={`relative overflow-hidden bg-[#111118] border border-white/5 rounded-2xl p-4 hover:border-white/10 transition-colors ${className}`}
    >
      <div
        className="absolute inset-0 opacity-[0.03] rounded-2xl pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`
        }}
      />
      {children}
    </motion.article>
  )
}