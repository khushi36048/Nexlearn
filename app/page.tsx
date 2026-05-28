import { Suspense } from 'react'
import Sidebar from '@/components/Sidebar'
import HeroTile from '@/components/HeroTile'
import CourseTile from '@/components/CourseTile'
import ActivityTile from '@/components/ActivityTile'
import { BentoGrid, BentoTile } from '@/components/BentoGrid'
import { SkeletonTile } from '@/components/SkeletonTile'
import { supabase } from '@/lib/supabase'
import type { Course, Student, UpcomingTask, ActivityLog } from '@/types'

async function CourseList() {
  const { data: courses, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) return (
    <div className="lg:col-span-3 text-center py-8 text-[#6b6b8a] text-sm">
      ⚠️ Could not load courses.
    </div>
  )

  return (
    <>
      {(courses as Course[]).map((course) => (
        <CourseTile key={course.id} course={course} />
      ))}
    </>
  )
}

function CourseSkeleton() {
  return (
    <>
      <SkeletonTile />
      <SkeletonTile />
      <SkeletonTile />
      <SkeletonTile />
    </>
  )
}

export default async function DashboardPage() {
  // Fetch all data in parallel from Supabase
  const [
    { data: studentData },
    { data: tasksData },
    { data: activityData },
    { data: coursesData }
  ] = await Promise.all([
    supabase.from('students').select('*').limit(1).single(),
    supabase.from('upcoming_tasks').select('*').order('id'),
    supabase.from('activity_log').select('*').order('day_index'),
    supabase.from('courses').select('*')
  ])

  const student    = studentData as Student | null
  const tasks      = (tasksData as UpcomingTask[])  ?? []
  const activity   = (activityData as ActivityLog[]) ?? []
  const courses    = (coursesData as Course[])       ?? []

  // Calculated stats from real data
  const avgProgress = courses.length
    ? Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length)
    : 0

  const initials = student?.name
    ?.split(' ')
    .map(n => n[0])
    .join('') ?? 'S'

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  })

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0a0f]">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-5">
        {/* Top bar */}
        <header className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-lg font-bold text-white">
              {greeting}, {student?.name?.split(' ')[0] ?? 'Student'} ✦
            </h1>
            <p className="text-xs text-[#6b6b8a]">
              {today} — keep the momentum
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-[#6b6b8a] border border-white/10 rounded-full px-3 py-1">
              🟡 {tasks.length} tasks due
            </span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4f7eff] to-[#9b6dff] flex items-center justify-center text-xs font-semibold text-white">
              {initials}
            </div>
          </div>
        </header>

        <BentoGrid>
          {/* Hero — dynamic name + streak from Supabase */}
          <HeroTile student={student} />

          {/* Stats — calculated from real Supabase data */}
          <BentoTile>
            <p className="text-[10px] font-medium text-[#6b6b8a] uppercase tracking-widest mb-4">
              Overview
            </p>
            <div className="flex flex-col justify-between h-[calc(100%-28px)] gap-3">
              {[
                { val: `${courses.length}`,  label: 'Active Courses', color: '#4f7eff' },
                { val: `${avgProgress}%`,     label: 'Avg. Progress',  color: '#34d4b0' },
                { val: `${tasks.length}`,     label: 'Tasks Due',      color: '#9b6dff' },
                { val: `${student?.streak ?? 0}d`, label: 'Day Streak', color: '#fbbf24' },
              ].map(({ val, label, color }) => (
                <div key={label} className="flex items-center justify-between">
                  <p className="text-[10px] uppercase tracking-widest text-[#6b6b8a]">{label}</p>
                  <p className="text-sm font-bold" style={{ color }}>{val}</p>
                </div>
              ))}
            </div>
          </BentoTile>

          {/* Courses — fetched from Supabase with Suspense */}
          <Suspense fallback={<CourseSkeleton />}>
            <CourseList />
          </Suspense>

          {/* Activity heatmap — from Supabase */}
          <ActivityTile logs={activity} />

          {/* Upcoming tasks — from Supabase */}
          <BentoTile>
            <p className="text-[10px] font-medium text-[#6b6b8a] uppercase tracking-widest mb-3">
              Upcoming
            </p>
            {tasks.length === 0 ? (
              <p className="text-[11px] text-[#6b6b8a] text-center py-4">
                No upcoming tasks 🎉
              </p>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 py-2.5 border-b border-white/5 last:border-none"
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: task.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-medium text-white truncate">
                      {task.name}
                    </p>
                    <p className="text-[10px] text-[#6b6b8a]">{task.due_time}</p>
                  </div>
                </div>
              ))
            )}
          </BentoTile>
        </BentoGrid>
      </main>
    </div>
  )
}