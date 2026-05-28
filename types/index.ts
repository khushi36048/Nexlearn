export interface Student {
  id: string
  name: string
  streak: number
}

export interface Course {
  id: string
  title: string
  progress: number
  icon_name: string
  created_at: string
}

export interface UpcomingTask {
  id: string
  name: string
  due_time: string
  color: string
}

export interface ActivityLog {
  id: string
  day_index: number
  value: number
}