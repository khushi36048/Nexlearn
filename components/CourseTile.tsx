'use client'
import { motion } from 'framer-motion'
import * as LucideIcons from 'lucide-react'
import { BentoTile } from './BentoGrid'
import type { Course } from '@/types'

const COLOR_MAP: Record<string, { icon: string; bar: string; glow: string }> = {
  Code2:    { icon: 'bg-[#4f7eff]/15 text-[#4f7eff]', bar: 'from-[#4f7eff] to-[#7da4ff]', glow: '#4f7eff' },
  Database: { icon: 'bg-[#9b6dff]/15 text-[#9b6dff]', bar: 'from-[#9b6dff] to-[#c4a4ff]', glow: '#9b6dff' },
  Terminal: { icon: 'bg-[#34d4b0]/15 text-[#34d4b0]', bar: 'from-[#34d4b0] to-[#6eecd4]', glow: '#34d4b0' },
  Globe:    { icon: 'bg-[#fbbf24]/15 text-[#fbbf24]', bar: 'from-[#fbbf24] to-[#fde68a]', glow: '#fbbf24' },
}

export default function CourseTile({ course }: { course: Course }) {
  const IconComponent = (LucideIcons as any)[course.icon_name] ?? LucideIcons.BookOpen
  const colors = COLOR_MAP[course.icon_name] ?? COLOR_MAP['Globe']

  return (
    <BentoTile className="cursor-pointer group">
      {/* Icon */}
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${colors.icon}`}>
        <IconComponent size={16} />
      </div>

      {/* Title */}
      <p className="text-[13px] font-medium text-white leading-snug mb-4">
        {course.title}
      </p>

      {/* Animated progress bar */}
      <div className="h-[3px] rounded-full bg-[#3a3a55] overflow-hidden mb-1.5">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${colors.bar}`}
          initial={{ width: '0%' }}
          animate={{ width: `${course.progress}%` }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1], delay: 0.4 }}
        />
      </div>

      {/* Progress label */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-[#6b6b8a]">Progress</span>
        <span className="text-[10px] font-medium" style={{ color: colors.glow }}>
          {course.progress}%
        </span>
      </div>
    </BentoTile>
  )
}