export function AdPlaceholder() {
  return (
    <div className="no-print max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-4">
      <div
        role="region"
        aria-label="Advertisement placeholder"
        className="w-full min-h-[76px] sm:min-h-[90px] rounded-xl border border-dashed border-slate-300 bg-white/80 flex flex-col sm:flex-row items-center justify-between gap-2 px-6 py-3 text-slate-500"
      >
        <span className="text-xs font-medium tracking-wide text-slate-400">
          Advertisement Space
        </span>
        <span className="text-xs text-slate-500 text-center">
          Responsive Educational Sponsor Slot (728 × 90 Desktop / 320 × 50 Mobile)
        </span>
        <span className="text-xs text-slate-400 hidden md:inline">No external ad scripts loaded</span>
      </div>
    </div>
  );
}
