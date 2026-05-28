export function SkeletonTile({ wide = false }: { wide?: boolean }) {
  return (
    <div
      className={`rounded-2xl bg-[#111118] border border-white/5 p-4 animate-pulse ${
        wide ? 'lg:col-span-2' : ''
      }`}
    >
      <div className="h-8 w-8 rounded-lg bg-white/5 mb-3" />
      <div className="h-3 bg-white/5 rounded w-3/4 mb-2" />
      <div className="h-3 bg-white/5 rounded w-1/2 mb-4" />
      <div className="h-[3px] bg-white/5 rounded" />
    </div>
  )
}