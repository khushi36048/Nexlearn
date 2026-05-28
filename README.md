# NexLearn — Student Learning Dashboard

A futuristic, fully dynamic student learning dashboard built for the Frontend Intern Challenge.

## 🔗 Links
- **GitHub:** https://github.com/khushi36048/Nexlearn
- **Live Demo:** https://nexlearn-khaki.vercel.app

---

## 🏗️ Architectural Choices

### Framework — Next.js App Router
Used Next.js 15 with App Router for true server-side rendering via React Server Components, keeping Supabase API keys secure and never exposed to the client.

### Database — Supabase
Supabase was chosen for instant PostgreSQL setup, built-in Row Level Security, and excellent TypeScript support. All four tables are fetched server-side.

### Styling — Tailwind CSS
Used for rapid dark-mode styling. Bento Grid layout built with CSS Grid via Tailwind's responsive utility classes.

### Animations — Framer Motion
All animations use exclusively `transform` and `opacity` — never layout properties — ensuring zero layout shifts and full GPU acceleration.

---

## ⚡ Server / Client Component Split

| Component | Type | Reason |
|---|---|---|
| `app/page.tsx` | Server | Fetches all Supabase data — API keys never reach client |
| `BentoGrid.tsx` | Client | Framer Motion variants and whileHover |
| `Sidebar.tsx` | Client | useState for active nav + layoutId animation |
| `CourseTile.tsx` | Client | Animated progress bar with motion |
| `HeroTile.tsx` | Client | Framer Motion entrance effects |
| `ActivityTile.tsx` | Client | Renders heatmap from server props |
| `SkeletonTile.tsx` | Server | Pure UI, no interactivity needed |

### Parallel Data Fetching
All four Supabase tables fetched simultaneously using `Promise.all()`:

```typescript
const [students, tasks, activity, courses] = await Promise.all([
  supabase.from('students').select('*').single(),
  supabase.from('upcoming_tasks').select('*'),
  supabase.from('activity_log').select('*'),
  supabase.from('courses').select('*')
])
```

Course tiles use `<Suspense>` with skeleton fallbacks so the rest of the dashboard renders immediately.

---

## 🔐 Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

> ⚠️ `.env.local` is listed in `.gitignore` and never committed.

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| Next.js 15 | Framework + Server Components |
| Supabase | PostgreSQL database |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| TypeScript | Type safety |
| Vercel | Deployment |

---

## ⚠️ Challenges Faced

### 1. Hydration Mismatch
`ActivityTile` used `Math.random()` which produced different values on server and client causing a React hydration error. Fixed by fetching real activity data from Supabase so every render is consistent.

### 2. Server / Client Boundary
Framer Motion requires `'use client'` but data fetching should stay server-side. Solution was to fetch all data in `app/page.tsx` (Server Component) and pass as props to Client Components.

### 3. Supabase RLS
Row Level Security blocked all reads by default. Fixed by adding explicit `anon` read policies for each table in Supabase SQL Editor.

### 4. TypeScript + Framer Motion
Framer Motion `transition` type inside `whileHover` caused TypeScript errors on build. Fixed by moving `transition` outside `whileHover` as a separate prop and using `as const` on type values.

### 5. Git Submodule Issue
A nested git folder caused Vercel to fail with submodule warnings. Fixed by removing the nested `.git` folder and force pushing clean code.

---

## 🚀 Running Locally

```bash
git clone https://github.com/khushi36048/Nexlearn.git
cd Nexlearn
npm install
cp .env.example .env.local
# Add your Supabase credentials to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)