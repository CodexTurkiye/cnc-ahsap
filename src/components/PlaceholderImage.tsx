type PlaceholderImageProps = {
  label: string;
  className?: string;
  aspect?: string; // e.g. "aspect-[16/9]" or "aspect-[4/3]"
};

export default function PlaceholderImage({ label, className = "", aspect = "aspect-[16/9]" }: PlaceholderImageProps) {
  return (
    <div className={`relative w-full ${aspect} overflow-hidden rounded-md border border-black/5 dark:border-white/10 bg-secondary ${className}`}>
      <svg viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#2C3E50" />
            <stop offset="100%" stopColor="#E67E22" />
          </linearGradient>
          <pattern id="p" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="60" height="60" fill="#000" opacity="0.06" />
            <path d="M0 30 H60 M30 0 V60" stroke="#fff" strokeOpacity="0.06" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="1200" height="675" fill="url(#g)" />
        <rect width="1200" height="675" fill="url(#p)" />
        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontFamily="sans-serif" fontSize="48" fontWeight="700" fill="#ffffff" opacity="0.95">
          {label}
        </text>
      </svg>
    </div>
  );
}


