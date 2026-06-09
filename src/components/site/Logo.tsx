export function Logo({ className = "", height = 36 }: { className?: string; height?: number }) {
  return (
    <div
      className={`flex items-center gap-2 select-none ${className}`}
      style={{ height }}
    >
      <div className="h-7 w-7 rounded-lg bg-gradient-brand" />
      <span
        className="font-display text-[15px] font-700 tracking-tight text-white"
        style={{ lineHeight: 1 }}
      >
        Viral Reel
      </span>
    </div>
  );
}
