'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Users,
  Settings,
  User
} from 'lucide-react'

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'courses',   icon: BookOpen,        label: 'Courses'   },
  { id: 'progress',  icon: BarChart2,       label: 'Progress'  },
  { id: 'community', icon: Users,           label: 'Community' },
]

export default function Sidebar() {
  const [active, setActive] = useState('dashboard')

  return (
    <nav className="w-14 bg-[#111118] border-r border-white/5 flex flex-col items-center py-4 gap-1 shrink-0 h-screen sticky top-0">
      {/* Logo */}
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4f7eff] to-[#9b6dff] flex items-center justify-center font-bold text-sm text-white mb-4">
        N
      </div>

      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = active === item.id
        return (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            aria-label={item.label}
            className="relative w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-colors duration-150 text-[#6b6b8a] hover:text-white"
          >
            {/* Spring animated background */}
            {isActive && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute inset-0 bg-[#4f7eff]/15 rounded-xl"
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              />
            )}
            {/* Left edge indicator */}
            <AnimatePresence>
              {isActive && (
                <motion.div
                  key="bar"
                  layoutId="nav-bar"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-[#4f7eff] rounded-r"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
            </AnimatePresence>
            <Icon
              size={17}
              className={isActive ? 'text-[#4f7eff] relative z-10' : 'relative z-10'}
            />
          </button>
        )
      })}

      <div className="flex-1" />

      <button
        aria-label="Settings"
        className="w-10 h-10 rounded-xl flex items-center justify-center text-[#6b6b8a] hover:text-white transition-colors"
      >
        <Settings size={17} />
      </button>
      <button
        aria-label="Profile"
        className="w-10 h-10 rounded-xl flex items-center justify-center text-[#6b6b8a] hover:text-white transition-colors"
      >
        <User size={17} />
      </button>
    </nav>
  )
}