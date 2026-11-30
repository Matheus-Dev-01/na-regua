export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="108" rx="26" fill="#D66A36" />
      <path d="M22 70h76" stroke="#101010" strokeWidth="12" strokeLinecap="round" />
      <path d="M32 36v20M60 30v26M88 36v20" stroke="#101010" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="font-display text-lg tracking-tight">NA RÉGUA</span>
    </span>
  );
}
