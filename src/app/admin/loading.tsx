export default function AdminLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Page header skeleton */}
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="h-6 w-48 rounded-lg bg-white/6" />
          <div className="h-3.5 w-72 rounded-md bg-white/4" />
        </div>
        <div className="h-9 w-28 rounded-lg bg-white/6" />
      </div>

      {/* Stats row skeleton */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-white/6 bg-[#111111] p-5 space-y-3">
            <div className="h-3.5 w-24 rounded-md bg-white/6" />
            <div className="h-7 w-16 rounded-lg bg-white/8" />
            <div className="h-2.5 w-20 rounded-md bg-white/4" />
          </div>
        ))}
      </div>

      {/* Content skeleton */}
      <div className="rounded-xl border border-white/6 bg-[#111111] p-5 space-y-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="h-9 w-9 rounded-lg bg-white/6 shrink-0" />
            <div className="flex-1 space-y-1.5">
              <div className="h-3.5 rounded-md bg-white/6" style={{ width: `${55 + (i % 3) * 15}%` }} />
              <div className="h-2.5 rounded-md bg-white/4" style={{ width: `${35 + (i % 4) * 10}%` }} />
            </div>
            <div className="h-6 w-16 rounded-full bg-white/5 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
