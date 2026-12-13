import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  aspectClassName?: string;
}

export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  aspectClassName = '',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#ECEAE4] text-[#525866] border border-[#E2E1DC] p-6 text-center ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#1B3B6F]/60"
        >
          <rect x="4" y="6" width="28" height="24" stroke="currentColor" strokeWidth="1.25" />
          <path d="M4 23L12.5 15.5L19.5 22L24.5 17.5L32 24" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="24" cy="12" r="2" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <span className="font-serif text-sm text-[#141619]">{fallbackTitle}</span>
        <span className="mt-1 text-xs text-[#525866]">Archival Plate</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${aspectClassName} ${className}`}
    />
  );
}

export function NeuralOdeDiagramFigure({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative w-full aspect-[4/3] bg-[#13171F] text-[#E6E8EE] overflow-hidden flex flex-col justify-between p-5 select-none ${className}`}
      role="img"
      aria-label="H-NODE multi-scale continuous-time latent dynamics diagram separating slow baseline drift from fast transient Denial-of-Wallet anomalies"
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-[#9BA3B4] tracking-tight">
        <span>H-NODE · Neural ODE-LTC</span>
        <span className="tabular-nums">dh/dt = f(h, x, t)</span>
      </div>

      <svg
        viewBox="0 0 400 228"
        className="w-full h-full my-1"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Subtle horizontal reference grid */}
        {[34, 78, 122, 166, 200].map((y, idx) => (
          <line
            key={y}
            x1="34"
            y1={y}
            x2="384"
            y2={y}
            stroke={idx === 2 ? '#3A4A66' : '#232B3A'}
            strokeWidth={idx === 2 ? '1' : '0.75'}
            strokeDasharray={idx === 2 ? '4 4' : undefined}
          />
        ))}

        {/* Irregular event timestamp verticals */}
        {[56, 98, 126, 174, 212, 238, 256, 286, 336, 368].map((x) => (
          <line key={x} x1={x} y1="22" x2={x} y2="204" stroke="#1E2634" strokeWidth="0.8" />
        ))}

        {/* Highlighted DoW anomaly window */}
        <rect
          x="226"
          y="24"
          width="74"
          height="180"
          fill="#E5B96F"
          fillOpacity="0.08"
          stroke="#E5B96F"
          strokeOpacity="0.35"
          strokeDasharray="3 3"
        />
        <text
          x="263"
          y="38"
          textAnchor="middle"
          fill="#E5B96F"
          fontSize="9"
          fontFamily="IBM Plex Mono, monospace"
        >
          DoW Window
        </text>

        {/* Slow context state h_s(t) — smooth long-horizon baseline */}
        <path
          d="M 34 152 C 92 146, 148 134, 204 130 C 260 126, 322 118, 384 112"
          stroke="#7CA7E8"
          strokeWidth="2.1"
        />

        {/* Fast transient state h_f(t) — responds sharply during DoW bursts */}
        <path
          d="M 34 122 C 62 118, 86 126, 114 120 C 144 114, 176 128, 214 122 C 228 120, 236 62, 248 58 C 258 55, 266 96, 276 66 C 284 44, 294 106, 308 118 C 334 124, 360 116, 384 120"
          stroke="#E5B96F"
          strokeWidth="1.9"
          strokeLinecap="round"
        />

        {/* Irregular FaaS invocation observation markers */}
        {[
          { x: 56, y: 120 },
          { x: 98, y: 123 },
          { x: 126, y: 118 },
          { x: 174, y: 124 },
          { x: 212, y: 122 },
          { x: 248, y: 58, alert: true },
          { x: 276, y: 66, alert: true },
          { x: 336, y: 120 },
          { x: 368, y: 119 },
        ].map((pt) => (
          <circle
            key={`${pt.x}-${pt.y}`}
            cx={pt.x}
            cy={pt.y}
            r={pt.alert ? '3.4' : '2.4'}
            fill={pt.alert ? '#E5B96F' : '#D4E2FA'}
          />
        ))}

        {/* Axis labels */}
        <text x="34" y="220" fill="#9BA3B4" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          t₀
        </text>
        <text x="208" y="220" textAnchor="middle" fill="#9BA3B4" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          Irregular FaaS Event Stream (t)
        </text>
        <text x="384" y="220" textAnchor="end" fill="#9BA3B4" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          tₙ
        </text>
      </svg>

      <div className="flex items-center justify-between text-[11px] font-mono text-[#9BA3B4] border-t border-[#262E3D] pt-2.5">
        <span className="text-[#7CA7E8]">— Slow Context h_s(t)</span>
        <span className="text-[#E5B96F]">— Fast Transient h_f(t)</span>
      </div>
    </div>
  );
}
