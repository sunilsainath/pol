// Realistic technical exploded-view illustration of the Nikon Z8 kit (pure SVG, no external assets).
export default function ExplodedCamera({ className = '' }: { className?: string }) {
  const ink = '#161311';
  const line = '#8A6654';

  return (
    <svg
      viewBox="0 0 1000 520"
      role="img"
      aria-labelledby="exploded-title exploded-desc"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="exploded-title">Exploded view of the Nikon Z8 camera and 24-70mm f/2.8 S lens</title>
      <desc id="exploded-desc">
        Realistic exploded technical diagram: tulip lens hood, coated front element, zoom lens group, nine-blade aperture unit, rear lens element, weather-sealed Z mount, 45.7 megapixel full-frame sensor, Nikon Z8 body and tilting monitor, arranged along the optical axis.
      </desc>

      <defs>
        {/* studio backdrop grid */}
        <pattern id="blueprint" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M25 0H0V25" fill="none" stroke="#E5D4C3" strokeWidth="0.6" />
        </pattern>

        {/* soft shadows */}
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="10" stdDeviation="7" floodColor="#292522" floodOpacity="0.24" />
        </filter>
        <filter id="shadowSm" x="-40%" y="-40%" width="180%" height="190%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#292522" floodOpacity="0.28" />
        </filter>

        {/* glass */}
        <radialGradient id="glassFront" cx="34%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="18%" stopColor="#e8f2f5" />
          <stop offset="42%" stopColor="#a9cbd6" />
          <stop offset="68%" stopColor="#4b7688" />
          <stop offset="88%" stopColor="#1e3a46" />
          <stop offset="100%" stopColor="#0f1f27" />
        </radialGradient>
        <radialGradient id="glassRear" cx="62%" cy="34%" r="78%">
          <stop offset="0%" stopColor="#f4fbfc" />
          <stop offset="22%" stopColor="#bfe0e6" />
          <stop offset="48%" stopColor="#648f9e" />
          <stop offset="76%" stopColor="#2d4a57" />
          <stop offset="100%" stopColor="#12222a" />
        </radialGradient>
        <linearGradient id="glassSide" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dff0f3" />
          <stop offset="35%" stopColor="#7fa9b6" />
          <stop offset="70%" stopColor="#315564" />
          <stop offset="100%" stopColor="#122530" />
        </linearGradient>

        {/* metals */}
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#5a534d" />
          <stop offset="18%" stopColor="#3b3531" />
          <stop offset="55%" stopColor="#26221f" />
          <stop offset="100%" stopColor="#151311" />
        </linearGradient>
        <linearGradient id="bodyTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6a625b" />
          <stop offset="45%" stopColor="#403a35" />
          <stop offset="100%" stopColor="#231f1c" />
        </linearGradient>
        <linearGradient id="gripGrad" x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor="#4a433d" />
          <stop offset="35%" stopColor="#2a2623" />
          <stop offset="100%" stopColor="#131110" />
        </linearGradient>
        <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4f0ea" />
          <stop offset="28%" stopColor="#c6bfb5" />
          <stop offset="52%" stopColor="#8d857c" />
          <stop offset="78%" stopColor="#d2cbc2" />
          <stop offset="100%" stopColor="#6c655e" />
        </linearGradient>
        <linearGradient id="ringMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d8d2ca" />
          <stop offset="35%" stopColor="#7a736b" />
          <stop offset="65%" stopColor="#3b3632" />
          <stop offset="100%" stopColor="#a59e95" />
        </linearGradient>
        <linearGradient id="barrel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#57504a" />
          <stop offset="22%" stopColor="#2e2a27" />
          <stop offset="60%" stopColor="#1b1816" />
          <stop offset="100%" stopColor="#302c28" />
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f7e7ba" />
          <stop offset="45%" stopColor="#c9a15e" />
          <stop offset="100%" stopColor="#8b6a38" />
        </linearGradient>
        <linearGradient id="hoodGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4b4540" />
          <stop offset="30%" stopColor="#26221f" />
          <stop offset="72%" stopColor="#171513" />
          <stop offset="100%" stopColor="#36312d" />
        </linearGradient>

        {/* sensor */}
        <linearGradient id="sensorGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1a4d5e" />
          <stop offset="28%" stopColor="#276b86" />
          <stop offset="52%" stopColor="#3a3f9a" />
          <stop offset="76%" stopColor="#6a3b8f" />
          <stop offset="100%" stopColor="#1f5d6d" />
        </linearGradient>
        <pattern id="sensorGrid" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M4 0H0V4" fill="none" stroke="#0c0f1c" strokeWidth="0.7" opacity="0.55" />
        </pattern>

        {/* monitor */}
        <linearGradient id="screenGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3c4750" />
          <stop offset="40%" stopColor="#12171c" />
          <stop offset="100%" stopColor="#252c33" />
        </linearGradient>
        <linearGradient id="screenDisplay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b4a63" />
          <stop offset="45%" stopColor="#142534" />
          <stop offset="100%" stopColor="#0a141d" />
        </linearGradient>

        {/* textures */}
        <pattern id="leather" width="5" height="5" patternUnits="userSpaceOnUse">
          <rect width="5" height="5" fill="#292522" />
          <circle cx="1.2" cy="1.2" r="0.85" fill="#4a433d" />
          <circle cx="3.8" cy="3.8" r="0.7" fill="#14110f" />
        </pattern>
        <pattern id="ribs" width="4" height="8" patternUnits="userSpaceOnUse">
          <rect width="4" height="8" fill="#1b1816" />
          <rect x="1.3" width="1.5" height="8" fill="#3f3934" />
        </pattern>

        <clipPath id="barrelClip">
          <rect x="214" y="192" width="100" height="136" rx="12" />
        </clipPath>
        <clipPath id="bodyClip">
          <rect x="622" y="164" width="222" height="212" rx="26" />
        </clipPath>
        <clipPath id="gripClip">
          <rect x="804" y="168" width="46" height="208" rx="21" />
        </clipPath>
        <clipPath id="hoodClip">
          <path d="M46 190 Q88 190 126 212 L126 308 Q88 330 46 330 Q38 330 38 322 L38 198 Q38 190 46 190 Z" />
        </clipPath>
      </defs>

      {/* backdrop */}
      <rect width="1000" height="520" fill="url(#blueprint)" opacity="0.35" />
      <ellipse cx="500" cy="455" rx="430" ry="26" fill="#292522" opacity="0.07" />

      {/* optical axis */}
      <line x1="20" y1="260" x2="980" y2="260" stroke={line} strokeWidth="1" strokeDasharray="4 7" opacity="0.55" />

      {/* ============================================================ */}
      {/* 01 — tulip lens hood                                         */}
      {/* ============================================================ */}
      <g filter="url(#shadow)">
        <path d="M46 190 Q88 190 126 212 L126 308 Q88 330 46 330 Q38 330 38 322 L38 198 Q38 190 46 190 Z" fill="url(#hoodGrad)" stroke={ink} strokeWidth="1.6" />
        <g clipPath="url(#hoodClip)">
          <rect x="38" y="190" width="88" height="7" fill="#ffffff" opacity="0.18" />
          <path d="M38 266 H126" stroke="#ffffff" strokeWidth="0.8" opacity="0.14" />
          <g stroke="#000000" strokeWidth="1.2" opacity="0.35">
            <line x1="70" y1="194" x2="70" y2="328" />
            <line x1="90" y1="198" x2="90" y2="325" />
            <line x1="108" y1="204" x2="108" y2="318" />
          </g>
          {/* clamp ring */}
          <rect x="116" y="204" width="12" height="112" fill="url(#ringMetal)" opacity="0.9" />
          <rect x="120" y="214" width="4" height="92" fill="url(#ribs)" opacity="0.7" />
        </g>
        {/* flared opening rim */}
        <ellipse cx="42" cy="260" rx="9" ry="69" fill="#100e0d" stroke="#57504a" strokeWidth="1.4" />
        <ellipse cx="42" cy="260" rx="5" ry="60" fill="#060505" />
        <circle cx="120" cy="260" r="2.2" fill="url(#gold)" />
        <path d="M46 192 Q88 192 122 212" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.28" />
      </g>

      {/* ============================================================ */}
      {/* 02 — front lens element with filter thread                   */}
      {/* ============================================================ */}
      <g filter="url(#shadow)">
        {/* outer knurled filter ring */}
        <ellipse cx="170" cy="260" rx="29" ry="77" fill="url(#ringMetal)" stroke={ink} strokeWidth="1.5" />
        <ellipse cx="170" cy="260" rx="29" ry="77" fill="none" stroke="#2a2623" strokeWidth="5" strokeDasharray="1.4 3.2" opacity="0.75" />
        <ellipse cx="170" cy="260" rx="24" ry="70" fill="#1b1816" stroke="#0d0b0a" strokeWidth="1" />
        {/* glass */}
        <ellipse cx="170" cy="260" rx="21" ry="64" fill="url(#glassFront)" stroke="#0b0a09" strokeWidth="1.2" />
        {/* coating reflections */}
        <ellipse cx="164" cy="252" rx="8" ry="34" fill="#ffffff" opacity="0.38" transform="rotate(-8 164 252)" />
        <ellipse cx="177" cy="270" rx="5" ry="24" fill="none" stroke="#d9b8a7" strokeWidth="1.6" opacity="0.55" transform="rotate(-8 177 270)" />
        <ellipse cx="170" cy="260" rx="13" ry="42" fill="none" stroke="#bfe0e6" strokeWidth="0.7" opacity="0.4" />
        <ellipse cx="174" cy="292" rx="9" ry="16" fill="#7fd2d9" opacity="0.22" />
        <path d="M154 218 A28 64 0 0 1 182 214" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
      </g>

      {/* ============================================================ */}
      {/* 03 — NIKKOR Z 24-70mm zoom lens group                        */}
      {/* ============================================================ */}
      <g filter="url(#shadow)">
        {/* rear glass peeking out */}
        <ellipse cx="310" cy="260" rx="13" ry="58" fill="url(#glassRear)" stroke={ink} strokeWidth="1.2" />
        {/* barrel */}
        <rect x="214" y="192" width="100" height="136" rx="12" fill="url(#barrel)" stroke={ink} strokeWidth="1.6" />
        <g clipPath="url(#barrelClip)">
          {/* zoom ring ribs */}
          <rect x="240" y="188" width="44" height="144" fill="url(#ribs)" />
          <rect x="240" y="188" width="44" height="5" fill="#ffffff" opacity="0.12" />
          <rect x="240" y="188" width="3" height="144" fill="#0d0b0a" opacity="0.7" />
          <rect x="281" y="188" width="3" height="144" fill="#0d0b0a" opacity="0.7" />
          {/* metallic accent bands */}
          <rect x="292" y="188" width="4" height="144" fill="url(#gold)" opacity="0.85" />
          <rect x="230" y="188" width="2" height="144" fill="#c9a15e" opacity="0.55" />
          {/* top/bottom highlights */}
          <rect x="214" y="193" width="100" height="5" fill="#ffffff" opacity="0.16" />
          <rect x="214" y="318" width="100" height="8" fill="#000000" opacity="0.3" />
        </g>
        {/* front opening of barrel */}
        <ellipse cx="222" cy="260" rx="14" ry="58" fill="#0f0d0c" stroke="#8d857c" strokeWidth="1.5" />
        <ellipse cx="222" cy="260" rx="10" ry="51" fill="url(#glassSide)" stroke="#0d0b0a" strokeWidth="1" />
        <ellipse cx="220" cy="248" rx="3.5" ry="18" fill="#ffffff" opacity="0.45" transform="rotate(-8 220 248)" />
        {/* lens function buttons */}
        <rect x="295" y="196" width="9" height="4" rx="1.5" fill="#3f3934" stroke="#8d857c" strokeWidth="0.6" />
        <rect x="295" y="204" width="9" height="4" rx="1.5" fill="#3f3934" stroke="#8d857c" strokeWidth="0.6" />
        <text x="262" y="318" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="5.5" letterSpacing="1.1" fill="#c9a15e" opacity="0.75">NIKKOR Z 24-70</text>
      </g>

      {/* ============================================================ */}
      {/* 04 — nine-blade aperture unit                                */}
      {/* ============================================================ */}
      <g filter="url(#shadow)">
        <rect x="344" y="198" width="14" height="10" rx="3" fill="url(#gold)" stroke="#5b4525" strokeWidth="0.8" />
        <rect x="336" y="202" width="34" height="116" rx="7" fill="url(#barrel)" stroke={ink} strokeWidth="1.5" />
        <rect x="336" y="206" width="34" height="4" fill="#ffffff" opacity="0.12" />
        <ellipse cx="353" cy="260" rx="15" ry="55" fill="#0b0908" stroke="#57504a" strokeWidth="1.4" />
        <g transform="translate(353 260)">
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map(a => (
            <path key={a} d="M0 -43 L17 -15 L4 -20 Z" fill="#6f665c" stroke="#1b1816" strokeWidth="0.7" transform={`rotate(${a})`} />
          ))}
          <circle r="14" fill="#040404" />
          <circle r="14" fill="none" stroke="#c9a15e" strokeWidth="0.7" opacity="0.8" />
          <circle r="24" fill="none" stroke="#a59e95" strokeWidth="0.6" opacity="0.4" />
        </g>
        <ellipse cx="353" cy="260" rx="15" ry="55" fill="none" stroke="#8d857c" strokeWidth="0.8" opacity="0.6" />
      </g>

      {/* ============================================================ */}
      {/* 05 — rear lens element                                       */}
      {/* ============================================================ */}
      <g filter="url(#shadow)">
        <ellipse cx="414" cy="260" rx="22" ry="63" fill="url(#ringMetal)" stroke={ink} strokeWidth="1.5" />
        <ellipse cx="414" cy="260" rx="17" ry="56" fill="#1a1816" stroke="#0c0b0a" strokeWidth="1" />
        <ellipse cx="414" cy="260" rx="16" ry="54" fill="url(#glassRear)" stroke="#0b0a09" strokeWidth="1" />
        <ellipse cx="418" cy="250" rx="5.5" ry="26" fill="#ffffff" opacity="0.4" transform="rotate(-8 418 250)" />
        <ellipse cx="410" cy="274" rx="4" ry="18" fill="#d9b8a7" opacity="0.35" />
        <path d="M404 222 A22 56 0 0 1 427 222" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
      </g>

      {/* ============================================================ */}
      {/* 06 — weather-sealed Z mount                                  */}
      {/* ============================================================ */}
      <g filter="url(#shadow)">
        <rect x="472" y="202" width="20" height="116" rx="5" fill="url(#barrel)" stroke={ink} strokeWidth="1.4" />
        <rect x="472" y="206" width="20" height="4" fill="#ffffff" opacity="0.12" />
        {/* flange */}
        <ellipse cx="492" cy="260" rx="19" ry="64" fill="url(#steel)" stroke={ink} strokeWidth="1.5" />
        <ellipse cx="492" cy="260" rx="15" ry="58" fill="none" stroke="#2a2623" strokeWidth="4" strokeDasharray="22 13" opacity="0.85" />
        <ellipse cx="492" cy="260" rx="11" ry="52" fill="#171513" stroke="#0d0b0a" strokeWidth="1" />
        {/* gold electronic contacts */}
        {[214, 228, 242, 286, 300, 314].map(y => (
          <circle key={y} cx="495" cy={y} r="1.7" fill="url(#gold)" stroke="#5b4525" strokeWidth="0.4" />
        ))}
        {/* screws */}
        {[[480, 214], [496, 210], [480, 308], [496, 312]].map(([cx, cy], k) => (
          <g key={k}>
            <circle cx={cx} cy={cy} r="2.4" fill="#d2cbc2" stroke="#3b3632" strokeWidth="0.6" />
            <line x1={cx - 1.5} y1={cy} x2={cx + 1.5} y2={cy} stroke="#3b3632" strokeWidth="0.6" />
          </g>
        ))}
        <ellipse cx="492" cy="260" rx="19" ry="64" fill="none" stroke="#ffffff" strokeWidth="0.7" opacity="0.35" />
      </g>

      {/* ============================================================ */}
      {/* 07 — full-frame stacked CMOS sensor (IBIS cage)              */}
      {/* ============================================================ */}
      <g filter="url(#shadow)">
        {/* gold flex ribbon */}
        <path d="M562 342 C552 374 584 390 600 362 C606 352 606 344 603 336" fill="none" stroke="#b89158" strokeWidth="11" opacity="0.95" />
        <path d="M562 342 C552 374 584 390 600 362 C606 352 606 344 603 336" fill="none" stroke="#f7e7ba" strokeWidth="1.2" strokeDasharray="2 3" opacity="0.8" />
        {/* IBIS frame */}
        <rect x="546" y="174" width="32" height="172" rx="9" fill="url(#barrel)" stroke={ink} strokeWidth="1.5" />
        <rect x="546" y="180" width="32" height="5" fill="#ffffff" opacity="0.12" />
        <rect x="550" y="181" width="24" height="158" rx="6" fill="none" stroke="url(#gold)" strokeWidth="1.6" />
        <rect x="556" y="188" width="14" height="144" rx="3" fill="#0a0a0c" stroke="#3b3632" strokeWidth="1" />
        {/* sensor active area */}
        <rect x="559" y="194" width="8" height="132" rx="2" fill="url(#sensorGrad)" />
        <rect x="559" y="194" width="8" height="132" rx="2" fill="url(#sensorGrid)" />
        <polygon points="559,222 567,204 567,246 559,264" fill="#ffffff" opacity="0.22" />
        <rect x="559" y="194" width="8" height="132" rx="2" fill="none" stroke="#7fd2d9" strokeWidth="0.6" opacity="0.6" />
        {/* screws */}
        {[[554, 182], [570, 182], [554, 336], [570, 336]].map(([cx, cy], k) => (
          <circle key={k} cx={cx} cy={cy} r="1.8" fill="#b8b0a6" stroke="#1b1816" strokeWidth="0.5" />
        ))}
      </g>

      {/* ============================================================ */}
      {/* 08 — Nikon Z8 body                                          */}
      {/* ============================================================ */}
      <g filter="url(#shadow)">
        {/* strap lug */}
        <circle cx="618" cy="202" r="6" fill="none" stroke="#b8b0a6" strokeWidth="2.4" />
        {/* EVF hump */}
        <path d="M668 166 L690 118 Q694 108 706 108 L770 108 Q782 108 786 118 L806 166 Z" fill="url(#bodyTop)" stroke={ink} strokeWidth="1.6" />
        <path d="M692 118 Q696 111 706 111 L770 111" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.28" />
        {/* hot shoe */}
        <rect x="714" y="97" width="46" height="12" rx="3" fill="url(#steel)" stroke={ink} strokeWidth="1.3" />
        <rect x="722" y="101" width="30" height="4" rx="1" fill="#1b1816" />
        {/* mode dial */}
        <rect x="676" y="105" width="26" height="9" rx="3" fill="#2c2825" stroke="url(#gold)" strokeWidth="1" />
        <g stroke="#8d857c" strokeWidth="0.7" opacity="0.7">
          <line x1="681" y1="106" x2="681" y2="113" /><line x1="686" y1="106" x2="686" y2="113" />
          <line x1="691" y1="106" x2="691" y2="113" /><line x1="696" y1="106" x2="696" y2="113" />
        </g>
        {/* eyepiece */}
        <rect x="786" y="124" width="17" height="28" rx="5" fill="#0f0d0c" stroke="#6b655e" strokeWidth="1.4" />
        <rect x="790" y="128" width="9" height="20" rx="3" fill="#1d2a33" />
        <rect x="791" y="130" width="3" height="14" rx="1.5" fill="#7fa9b6" opacity="0.5" />
        {/* main chassis */}
        <rect x="622" y="164" width="222" height="212" rx="26" fill="url(#bodyGrad)" stroke={ink} strokeWidth="2" />
        <g clipPath="url(#bodyClip)">
          {/* top plate highlight */}
          <rect x="622" y="164" width="222" height="46" fill="url(#bodyTop)" opacity="0.7" />
          <path d="M648 166 H820" stroke="#ffffff" strokeWidth="1.1" opacity="0.3" />
          {/* leatherette wrap */}
          <rect x="636" y="238" width="178" height="126" rx="14" fill="url(#leather)" opacity="0.6" />
          <rect x="636" y="238" width="178" height="126" rx="14" fill="none" stroke="#0c0b0a" strokeWidth="1.2" opacity="0.7" />
          {/* seam lines */}
          <path d="M622 228 H806" stroke="#0c0b0a" strokeWidth="1.2" opacity="0.55" />
          {/* bottom shading */}
          <rect x="622" y="352" width="222" height="24" fill="#000000" opacity="0.28" />
          {/* sensor opening (mount throat) */}
          <rect x="626" y="222" width="10" height="82" rx="4" fill="#070606" />
          <rect x="629" y="228" width="4" height="70" rx="2" fill="url(#gold)" opacity="0.8" />
        </g>
        {/* front buttons / controls */}
        <circle cx="656" cy="200" r="5" fill="#2c2825" stroke="#8d857c" strokeWidth="1" />
        <circle cx="656" cy="200" r="1.4" fill="url(#gold)" />
        <circle cx="676" cy="200" r="4" fill="#2c2825" stroke="#8d857c" strokeWidth="1" />
        <rect x="692" y="195" width="16" height="9" rx="2.5" fill="#2c2825" stroke="#8d857c" strokeWidth="0.9" />
        <circle cx="732" cy="200" r="4.5" fill="#2c2825" stroke="#8d857c" strokeWidth="1" />
        <circle cx="732" cy="200" r="1.2" fill="#b23a2e" />
        {/* red accent badge */}
        <rect x="784" y="186" width="7" height="22" rx="2.5" fill="#a8322a" />
        {/* Z 8 badge */}
        <text x="722" y="332" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="600" letterSpacing="5" fill="#e7e1d9" opacity="0.62">Z 8</text>
        <text x="700" y="214" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="6.5" letterSpacing="2.4" fill="#e7e1d9" opacity="0.45">FULL FRAME</text>
        {/* grip */}
        <rect x="804" y="168" width="46" height="208" rx="21" fill="url(#gripGrad)" stroke={ink} strokeWidth="1.6" />
        <g clipPath="url(#gripClip)">
          <rect x="804" y="230" width="46" height="140" fill="url(#leather)" opacity="0.55" />
          <path d="M806 250 Q828 258 850 248" fill="none" stroke="#0c0b0a" strokeWidth="2.6" opacity="0.65" />
          <path d="M806 284 Q828 292 850 282" fill="none" stroke="#0c0b0a" strokeWidth="2.6" opacity="0.65" />
          <path d="M806 318 Q828 326 850 316" fill="none" stroke="#0c0b0a" strokeWidth="2.6" opacity="0.65" />
          <rect x="838" y="172" width="6" height="200" fill="#ffffff" opacity="0.08" />
        </g>
        {/* shutter button */}
        <ellipse cx="822" cy="150" rx="17" ry="6" fill="#3b3632" stroke={ink} strokeWidth="1.2" />
        <rect x="812" y="134" width="20" height="14" rx="4" fill="#2c2825" stroke="url(#gold)" strokeWidth="1.2" />
        <ellipse cx="822" cy="134" rx="10" ry="3.2" fill="#4a443e" />
        {/* screws */}
        {[[640, 348], [792, 190], [648, 190]].map(([cx, cy], k) => (
          <circle key={k} cx={cx} cy={cy} r="2" fill="#57504a" stroke="#0c0b0a" strokeWidth="0.6" />
        ))}
        {/* body edge sheen */}
        <path d="M650 166 Q636 168 630 186" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.25" />
      </g>

      {/* ============================================================ */}
      {/* 09 — tilting monitor (exploded glass / panel / housing)      */}
      {/* ============================================================ */}
      <g filter="url(#shadow)">
        {/* hinge */}
        <rect x="870" y="226" width="16" height="68" rx="6" fill="url(#steel)" stroke={ink} strokeWidth="1.3" />
        <line x1="878" y1="232" x2="878" y2="288" stroke="#3b3632" strokeWidth="1.2" strokeDasharray="3 4" />
        {/* back housing */}
        <g transform="rotate(-4 910 260)">
          <rect x="892" y="184" width="18" height="158" rx="5" fill="url(#barrel)" stroke={ink} strokeWidth="1.4" />
          {/* display panel */}
          <rect x="916" y="188" width="8" height="150" rx="2.5" fill="url(#screenDisplay)" stroke="#3b3632" strokeWidth="1" />
          {/* front glass */}
          <rect x="931" y="186" width="9" height="154" rx="3" fill="url(#screenGlass)" stroke="#6b655e" strokeWidth="1.2" />
          <rect x="933" y="190" width="2" height="120" rx="1" fill="#ffffff" opacity="0.3" />
          <circle cx="901" cy="200" r="2" fill="#8d857c" stroke="#1b1816" strokeWidth="0.5" />
          <circle cx="901" cy="326" r="2" fill="#8d857c" stroke="#1b1816" strokeWidth="0.5" />
        </g>
      </g>

      {/* ============================================================ */}
      {/* labels & leader lines                                        */}
      {/* ============================================================ */}
      <g stroke={line} strokeWidth="0.9" opacity="0.65">
        <line x1="82" y1="86" x2="82" y2="188" />
        <line x1="264" y1="86" x2="264" y2="186" />
        <line x1="414" y1="86" x2="414" y2="195" />
        <line x1="562" y1="86" x2="562" y2="172" />
        <line x1="772" y1="86" x2="772" y2="106" />
        <line x1="170" y1="340" x2="170" y2="438" />
        <line x1="353" y1="324" x2="353" y2="438" />
        <line x1="492" y1="328" x2="492" y2="438" />
        <line x1="900" y1="352" x2="900" y2="438" />
      </g>
      <g fill={line} opacity="0.85">
        <circle cx="82" cy="188" r="2.2" /><circle cx="264" cy="186" r="2.2" />
        <circle cx="414" cy="195" r="2.2" /><circle cx="562" cy="172" r="2.2" />
        <circle cx="772" cy="106" r="2.2" /><circle cx="170" cy="340" r="2.2" />
        <circle cx="353" cy="324" r="2.2" /><circle cx="492" cy="328" r="2.2" />
        <circle cx="900" cy="352" r="2.2" />
      </g>

      {/* top labels */}
      <g fontFamily="Inter, sans-serif" textAnchor="middle">
        <g fontSize="10.5" letterSpacing="1.3" fill="#3d3733" fontWeight="600">
          <text x="82" y="48"><tspan fill="#B89158">01</tspan>  LENS HOOD</text>
          <text x="264" y="48"><tspan fill="#B89158">03</tspan>  ZOOM LENS GROUP</text>
          <text x="414" y="48"><tspan fill="#B89158">05</tspan>  REAR ELEMENT</text>
          <text x="562" y="48"><tspan fill="#B89158">07</tspan>  FULL-FRAME SENSOR</text>
          <text x="772" y="48"><tspan fill="#B89158">08</tspan>  NIKON Z8 BODY</text>
        </g>
        <g fontSize="8.5" letterSpacing="0.5" fill="#8a7c70">
          <text x="82" y="64">HB-102 tulip hood</text>
          <text x="264" y="64">NIKKOR Z 24-70mm f/2.8</text>
          <text x="414" y="64">Multi-coated rear group</text>
          <text x="562" y="64">45.7 MP stacked CMOS · IBIS</text>
          <text x="772" y="64">Magnesium alloy · weather sealed</text>
        </g>
      </g>

      {/* bottom labels */}
      <g fontFamily="Inter, sans-serif" textAnchor="middle">
        <g fontSize="10.5" letterSpacing="1.3" fill="#3d3733" fontWeight="600">
          <text x="170" y="454"><tspan fill="#B89158">02</tspan>  FRONT ELEMENT</text>
          <text x="353" y="454"><tspan fill="#B89158">04</tspan>  APERTURE UNIT</text>
          <text x="492" y="454"><tspan fill="#B89158">06</tspan>  LENS MOUNT</text>
          <text x="890" y="454"><tspan fill="#B89158">09</tspan>  TILTING MONITOR</text>
        </g>
        <g fontSize="8.5" letterSpacing="0.5" fill="#8a7c70">
          <text x="170" y="470">Anti-reflective coated glass</text>
          <text x="353" y="470">9-blade diaphragm</text>
          <text x="492" y="470">Sealed Z mount · gold pins</text>
          <text x="890" y="470">3.2-inch tilting touchscreen</text>
        </g>
      </g>
    </svg>
  );
}
