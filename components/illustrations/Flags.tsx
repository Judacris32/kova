import type { Currency } from "@/lib/money";

/** Small round currency flags drawn in SVG (emoji flags don't render on Windows). */
export function Flag({ currency, size = 24 }: { currency: Currency; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0 overflow-hidden rounded-full shadow-[0_0_0_1px_rgba(11,15,31,0.08)]">
      <g>
        {currency === "USD" && (
          <>
            <rect width="24" height="24" fill="#FFFFFF" />
            {[0, 6.8, 13.7, 20.6].map((y) => (
              <rect key={y} y={y} width="24" height="3.4" fill="#D22F27" />
            ))}
            <rect width="11" height="10.2" fill="#1E3A8A" />
          </>
        )}
        {currency === "GBP" && (
          <>
            <rect width="24" height="24" fill="#1E3A8A" />
            <path d="M0 0 L24 24 M24 0 L0 24" stroke="#FFFFFF" strokeWidth="5" />
            <path d="M0 0 L24 24 M24 0 L0 24" stroke="#D22F27" strokeWidth="1.6" />
            <path d="M12 0 V24 M0 12 H24" stroke="#FFFFFF" strokeWidth="7" />
            <path d="M12 0 V24 M0 12 H24" stroke="#D22F27" strokeWidth="4" />
          </>
        )}
        {currency === "EUR" && (
          <>
            <rect width="24" height="24" fill="#1E3A8A" />
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return <circle key={i} cx={12 + Math.sin(a) * 6.5} cy={12 - Math.cos(a) * 6.5} r="1.3" fill="#FACC15" />;
            })}
          </>
        )}
        {currency === "CAD" && (
          <>
            <rect width="24" height="24" fill="#FFFFFF" />
            <rect width="6" height="24" fill="#D22F27" />
            <rect x="18" width="6" height="24" fill="#D22F27" />
            <path d="M12 6 l1.4 3 l2.2 -0.8 l-0.8 3.4 l1.8 0.4 l-3.2 2.6 l0.4 1.6 h-1.2 v3 h-1.2 v-3 h-1.2 l0.4 -1.6 l-3.2 -2.6 l1.8 -0.4 l-0.8 -3.4 l2.2 0.8 z" fill="#D22F27" />
          </>
        )}
      </g>
    </svg>
  );
}
