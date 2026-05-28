'use client'
import { BentoTile } from './BentoGrid'
import type { ActivityLog } from '@/types'

function getLevel(n: number) {
  if (n === 0) return 'bg-[#1c1c28]'
  if (n < 2)   return 'bg-[#1a3a6e]'
  if (n < 4)   return 'bg-[#2a5bab]'
  if (n < 6)   return 'bg-[#3d7de0]'
  return 'bg-[#4f7eff]'
}

export default function ActivityTile({ logs }: { logs: ActivityLog[] }) {
  const sorted = [...logs].sort((a, b) => a.day_index - b.day_index)

  const totalActiveDays = sorted.filter(l => l.value > 0).length
  const maxStreak = sorted.reduce((max, log, i) => {
    if (log.value === 0) return max
    let streak = 1
    let j = i + 1
    while (j < sorted.length && sorted[j].value > 0) { streak++; j++ }
    return Math.max(max, streak)
  }, 0)

  return (
    <BentoTile className="lg:col-span-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-[10px] font-medium text-[#6b6b8a] uppercase tracking-widest">
          Learning Activity
        </p>
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-[#6b6b8a]">
            <span className="text-white font-medium">{totalActiveDays}</span> active days
          </span>
          <span className="text-[10px] text-[#6b6b8a]">
            Best streak: <span className="text-[#4f7eff] font-medium">{maxStreak}</span>
          </span>
        </div>
      </div>

      {/* Heatmap grid */}
      <div
        className="grid gap-[3px]"
        style={{ gridTemplateColumns: 'repeat(26, 1fr)' }}
        aria-label="Activity heatmap"
      >
        {sorted.map((log) => (
          <div
            key={log.id}
            title={`Day ${log.day_index}: ${log.value} sessions`}
            className={`aspect-square rounded-[2px] transition-opacity hover:opacity-70 ${getLevel(log.value)}`}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-1.5 mt-3 justify-end">
        <span className="text-[9px] text-[#6b6b8a]">Less</span>
        {['bg-[#1c1c28]', 'bg-[#1a3a6e]', 'bg-[#2a5bab]', 'bg-[#3d7de0]', 'bg-[#4f7eff]'].map((bg, i) => (
          <div key={i} className={`w-2 h-2 rounded-[2px] ${bg}`} />
        ))}
        <span className="text-[9px] text-[#6b6b8a]">More</span>
      </div>
    </BentoTile>
  )
}