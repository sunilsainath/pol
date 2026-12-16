// Technical exploded-view illustration of the Nikon Z8 kit (pure SVG, no external assets).
export default function ExplodedCamera({ className = '' }: { className?: string }) {
  const stroke = '#292522';
  const line = '#8A6654';
  const gold = '#B89158';
  const label = '#6b5f57';

  return (
    <svg
      viewBox="0 0 900 420"
      role="img"
      aria-labelledby="exploded-title exploded-desc"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="exploded-title">Exploded view of the Nikon Z8 camera</title>
      <desc id="exploded-desc">
        Exploded diagram showing the lens hood, front element, zoom lens group, aperture blades, rear element, lens mount, full-frame sensor, camera body and tilting monitor of a Nikon Z8.
      </desc>

      <defs>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBF6EF" />
          <stop offset="45%" stopColor="#D9B8A7" />
          <stop offset="100%" stopColor="#8A6654" />
        </linearGradient>
        <linearGradient id="glass2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5EDE4" />
          <stop offset="50%" stopColor="#C9A68F" />
          <stop offset="100%" stopColor="#6d5142" />
        </linearGradient>
        <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a423d" />
          <stop offset="50%" stopColor="#292522" />
          <stop offset="100%" stopColor="#1b1816" />
        </linearGradient>
        <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8e2da" />
          <stop offset="50%" stopColor="#b8b0a6" />
          <stop offset="100%" stopColor="#8d857c" />
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E7D3A8" />
          <stop offset="50%" stopColor="#B89158" />
          <stop offset="100%" stopColor="#8f6d3c" />
        </linearGradient>
        <pattern id="sensorGrid" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="none" />
          <path d="M6 0H0V6" fill="none" stroke="#6b4f2a" strokeWidth="0.6" opacity="0.55" />
        </pattern>
      </defs>

      {/* optical axis */}
      <line x1="24" y1="225" x2="876" y2="225" stroke={line} strokeWidth="1" strokeDasharray="3 7" opacity="0.5" />

      {/* 01 — lens hood */}
      <path d="M38 152 L100 170 L100 280 L38 298 Z" fill="#F5EDE4" stroke={line} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M46 160 L100 175" stroke={line} strokeWidth="0.8" opacity="0.6" />
      <path d="M46 290 L100 275" stroke={line} strokeWidth="0.8" opacity="0.6" />

      {/* 02 — front element */}
      <circle cx="140" cy="225" r="50" fill="#F5EDE4" stroke={stroke} strokeWidth="2" />
      <circle cx="140" cy="225" r="42" fill="url(#glass)" stroke={gold} strokeWidth="1.5" />
      <circle cx="140" cy="225" r="28" fill="none" stroke="#FBF6EF" strokeWidth="0.9" opacity="0.65" />
      <path d="M112 205 A38 38 0 0 1 146 187" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />

      {/* 03 — zoom lens group */}
      <rect x="204" y="165" width="66" height="120" rx="10" fill="url(#metal)" stroke={stroke} strokeWidth="1.8" />
      <line x1="217" y1="167" x2="217" y2="283" stroke={gold} strokeWidth="1.4" opacity="0.8" />
      <line x1="240" y1="167" x2="240" y2="283" stroke={gold} strokeWidth="1.4" opacity="0.5" />
      <ellipse cx="270" cy="225" rx="11" ry="46" fill="url(#glass2)" stroke={gold} strokeWidth="1.2" />
      <ellipse cx="262" cy="206" rx="3" ry="12" fill="#ffffff" opacity="0.5" />

      {/* 04 — aperture blades */}
      <rect x="290" y="172" width="42" height="106" rx="8" fill="#3a342f" stroke={stroke} strokeWidth="1.6" />
      <g transform="translate(311 225)">
        {[0, 60, 120, 180, 240, 300].map(a => (
          <path key={a} d="M0 -34 L13 -12 L4 -16 Z" fill="url(#gold)" opacity="0.9" transform={`rotate(${a})`} />
        ))}
        <circle r="13" fill="#1b1816" />
        <circle r="13" fill="none" stroke="#E7D3A8" strokeWidth="0.8" opacity="0.7" />
      </g>

      {/* 05 — rear element */}
      <circle cx="372" cy="225" r="46" fill="#F5EDE4" stroke={stroke} strokeWidth="2" />
      <circle cx="372" cy="225" r="37" fill="url(#glass2)" stroke={gold} strokeWidth="1.5" />
      <circle cx="372" cy="225" r="23" fill="none" stroke="#FBF6EF" strokeWidth="0.9" opacity="0.55" />
      <path d="M348 205 A34 34 0 0 1 378 190" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

      {/* 06 — lens mount */}
      <rect x="436" y="156" width="24" height="138" rx="8" fill="url(#steel)" stroke={stroke} strokeWidth="1.8" />
      <line x1="448" y1="160" x2="448" y2="290" stroke={gold} strokeWidth="1.2" opacity="0.7" />
      <circle cx="444" cy="180" r="2.2" fill={gold} />
      <circle cx="444" cy="200" r="2.2" fill={gold} />
      <circle cx="444" cy="250" r="2.2" fill={gold} />
      <circle cx="444" cy="270" r="2.2" fill={gold} />

      {/* 08 — camera body */}
      <path d="M512 132 L534 98 L612 98 L634 132 Z" fill="#332e2a" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
      <rect x="486" y="132" width="228" height="196" rx="24" fill="url(#metal)" stroke={stroke} strokeWidth="2" />
      <rect x="668" y="146" width="38" height="168" rx="16" fill="#3a342f" stroke={stroke} strokeWidth="1.2" />
      <circle cx="672" cy="114" r="10" fill="#332e2a" stroke={gold} strokeWidth="1.5" />
      <rect x="600" y="112" width="34" height="10" rx="4" fill="#3a342f" stroke={gold} strokeWidth="1" />
      {/* exposed sensor */}
      <rect x="494" y="172" width="18" height="112" rx="5" fill="#1b1816" stroke={gold} strokeWidth="1.6" />
      <rect x="499" y="180" width="8" height="96" rx="2" fill="url(#gold)" />
      <rect x="499" y="180" width="8" height="96" rx="2" fill="url(#sensorGrid)" />
      {/* body details */}
      <circle cx="566" cy="170" r="7" fill="none" stroke={gold} strokeWidth="1.2" opacity="0.7" />
      <rect x="536" y="286" width="52" height="16" rx="8" fill="none" stroke="#F5EDE4" strokeWidth="0.9" opacity="0.35" />
      <text x="618" y="296" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" letterSpacing="3" fill="#F5EDE4" opacity="0.6">Z 8</text>

      {/* 09 — tilting monitor */}
      <rect x="772" y="168" width="16" height="124" rx="6" fill="#3a342f" stroke={stroke} strokeWidth="1.6" />
      <rect x="800" y="156" width="22" height="140" rx="7" fill="#292522" stroke={gold} strokeWidth="1.6" />
      <rect x="805" y="166" width="12" height="120" rx="3" fill="#4b4640" />
      <circle cx="808" cy="252" r="1.6" fill="#F5EDE4" opacity="0.7" />
      <circle cx="813" cy="252" r="1.6" fill="#F5EDE4" opacity="0.7" />

      {/* guide lines + labels — top */}
      <g stroke={line} strokeWidth="0.9" opacity="0.65">
        <line x1="68" y1="86" x2="68" y2="150" />
        <line x1="228" y1="86" x2="228" y2="164" />
        <line x1="372" y1="86" x2="372" y2="178" />
        <line x1="510" y1="86" x2="510" y2="170" />
        <line x1="652" y1="86" x2="652" y2="131" />
      </g>
      <g fontFamily="Inter, sans-serif" fontSize="11" letterSpacing="1.4" fill={label} textAnchor="middle">
        <text x="68" y="54"><tspan fill={gold} fontWeight="600">01</tspan>  LENS HOOD</text>
        <text x="228" y="54"><tspan fill={gold} fontWeight="600">03</tspan>  LENS GROUP</text>
        <text x="372" y="54"><tspan fill={gold} fontWeight="600">05</tspan>  REAR ELEMENT</text>
        <text x="510" y="54"><tspan fill={gold} fontWeight="600">07</tspan>  FULL-FRAME SENSOR</text>
        <text x="652" y="54"><tspan fill={gold} fontWeight="600">08</tspan>  NIKON Z8 BODY</text>
      </g>

      {/* guide lines + labels — bottom */}
      <g stroke={line} strokeWidth="0.9" opacity="0.65">
        <line x1="140" y1="278" x2="140" y2="348" />
        <line x1="311" y1="280" x2="311" y2="348" />
        <line x1="448" y1="296" x2="448" y2="348" />
        <line x1="811" y1="298" x2="811" y2="348" />
      </g>
      <g fontFamily="Inter, sans-serif" fontSize="11" letterSpacing="1.4" fill={label} textAnchor="middle">
        <text x="140" y="368"><tspan fill={gold} fontWeight="600">02</tspan>  FRONT ELEMENT</text>
        <text x="311" y="368"><tspan fill={gold} fontWeight="600">04</tspan>  APERTURE BLADES</text>
        <text x="448" y="368"><tspan fill={gold} fontWeight="600">06</tspan>  LENS MOUNT</text>
        <text x="811" y="368"><tspan fill={gold} fontWeight="600">09</tspan>  TILTING MONITOR</text>
      </g>
    </svg>
  );
}
