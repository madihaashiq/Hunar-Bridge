export function SkeletonLoader({ rows = 3, className = '' }) {
  return (
    <div className={`space-y-3 animate-pulse ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-16 rounded-2xl bg-slate-200/70" />
      ))}
    </div>
  );
}
