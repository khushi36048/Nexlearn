'use client'
import { BentoTile } from './BentoGrid'
import type { Student } from '@/types'

export default function HeroTile({ student }: { student: Student | null }) {
  const name = student?.name?.split(' ')[0] ?? 'Student'
  const streak = student?.streak ?? 0
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

  return (
    <BentoTile className="lg:col-span-2 bg-gradient-to-br from-[#0f1128] via-[#12102a] to-[#0e1520] border-[#4f7eff]/10">
      {/* Glow blob */}
      <div className="absolute -top-10 -right-5 w-44 h-44 rounded-full bg-[#4f7eff]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-5 w-32 h-32 rounded-full bg-[#9b6dff]/10 blur-3xl pointer-events-none" />

      <p className="text-2xl font-bold text-white mb-1">
        Welcome back, {name} 👋
      </p>
      <p className="text-xs text-[#6b6b8a] mb-5">
        You're on a roll — don't break the chain.
      </p>

      {/* Streak tracker */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[11px] text-[#6b6b8a] mr-1">Streak</span>
        {days.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <div
              className={`w-2 h-2 rounded-sm transition-all ${
                i < streak
                  ? i === streak - 1
                    ? 'bg-[#4f7eff] shadow-[0_0_6px_#4f7eff]'
                    : 'bg-[#4f7eff]'
                  : 'bg-[#3a3a55]'
              }`}
            />
            <span className="text-[9px] text-[#3a3a55]">{d}</span>
          </div>
        ))}
        <span className="ml-2 text-xs font-medium text-[#7da4ff]">
          {streak} days 🔥
        </span>
      </div>

      {/* Progress summary */}
      <div className="mt-4 flex items-center gap-2">
        <div className="h-1.5 flex-1 rounded-full bg-[#1c1c28] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#4f7eff] to-[#9b6dff]"
            style={{ width: `${Math.min((streak / 30) * 100, 100)}%` }}
          />
        </div>
        <span className="text-[10px] text-[#6b6b8a]">{streak}/30 day goal</span>
      </div>
    </BentoTile>
  )
}