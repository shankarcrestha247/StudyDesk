function Sparkle({ x, y, size = 1, color = "#f2c230" }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${size})`}
      d="M0-12L3-3 12 0 3 3 0 12-3 3-12 0-3-3Z"
      fill={color}
    />
  );
}

export default function DeskScene({ className = "" }) {
  return (
    <svg
      viewBox="0 0 640 480"
      role="img"
      aria-label="A study desk with a laptop showing progress, a lamp, a mug, a plant and a stack of books"
      className={className}
    >
      {/* background */}
      <circle cx="330" cy="240" r="205" fill="#e3e0ff" />
      <circle cx="572" cy="64" r="26" fill="#f2c230" />
      <circle cx="40" cy="236" r="14" fill="#14b8a6" />
      <Sparkle x={560} y={250} size={1.1} color="#14b8a6" />
      <Sparkle x={250} y={60} size={0.9} />
      <Sparkle x={612} y={160} size={0.7} color="#5b3df5" />

      {/* desk */}
      <rect x="24" y="358" width="592" height="22" rx="8" fill="#1f1d5c" />
      <rect x="64" y="380" width="14" height="76" rx="4" fill="#1f1d5c" />
      <rect x="562" y="380" width="14" height="76" rx="4" fill="#1f1d5c" />

      {/* to-do card */}
      <g transform="rotate(-5 120 110)">
        <rect x="40" y="62" width="176" height="108" rx="14" fill="#fff" stroke="#1f1d5c" strokeWidth="3" />
        <rect x="58" y="80" width="16" height="16" rx="4" fill="#14b8a6" />
        <path d="M61 88l4 4 7-8" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="84" y="84" width="104" height="8" rx="4" fill="#cbd5e1" />
        <rect x="58" y="108" width="16" height="16" rx="4" fill="#14b8a6" />
        <path d="M61 116l4 4 7-8" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="84" y="112" width="84" height="8" rx="4" fill="#cbd5e1" />
        <rect x="58" y="136" width="16" height="16" rx="4" fill="#fff" stroke="#1f1d5c" strokeWidth="3" />
        <rect x="84" y="140" width="94" height="8" rx="4" fill="#cbd5e1" />
      </g>

      {/* timer */}
      <circle cx="504" cy="152" r="38" fill="#fff" stroke="#1f1d5c" strokeWidth="4" />
      <rect x="492" y="104" width="24" height="8" rx="3" fill="#1f1d5c" />
      <path d="M504 152V128M504 152l16 10" stroke="#1f1d5c" strokeWidth="5" strokeLinecap="round" />
      <path d="M504 118a34 34 0 0128 53" stroke="#5b3df5" strokeWidth="6" fill="none" strokeLinecap="round" />

      {/* plant */}
      <path d="M48 330h46l-6 28H54z" fill="#ff7a59" />
      <path d="M72 330c-30-10-34-46-18-70 24 14 30 46 18 70z" fill="#14b8a6" />
      <path d="M74 330c4-34 26-56 48-60 2 28-14 54-48 60z" fill="#0f9488" />
      <path d="M72 330c-2-24 6-44 20-56 10 22 2 46-20 56z" fill="#2dd4bf" />

      {/* lamp */}
      <path d="M176 240L122 358h116z" fill="#f2c230" opacity=".16" />
      <ellipse cx="140" cy="356" rx="30" ry="6" fill="#1f1d5c" />
      <path d="M140 354V262l38-62" stroke="#1f1d5c" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M160 186l46 16-20 38-48-16z" fill="#f2c230" stroke="#1f1d5c" strokeWidth="3" strokeLinejoin="round" />

      {/* laptop */}
      <rect x="198" y="190" width="226" height="154" rx="12" fill="#1f1d5c" />
      <rect x="208" y="200" width="206" height="134" rx="6" fill="#fff" />
      <rect x="208" y="200" width="206" height="26" rx="6" fill="#5b3df5" />
      <rect x="220" y="209" width="70" height="8" rx="4" fill="#fff" opacity=".9" />
      <rect x="222" y="240" width="92" height="11" rx="5" fill="#1f1d5c" />
      <rect x="222" y="260" width="140" height="7" rx="3.5" fill="#cbd5e1" />
      <rect x="222" y="274" width="120" height="7" rx="3.5" fill="#cbd5e1" />
      <rect x="222" y="300" width="150" height="10" rx="5" fill="#e3e0ff" />
      <rect x="222" y="300" width="94" height="10" rx="5" fill="#5b3df5" />
      <circle cx="384" cy="246" r="14" fill="#14b8a6" />
      <path d="M377 246l5 5 9-10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="180" y="342" width="262" height="16" rx="8" fill="#94a3b8" />

      {/* sticky note */}
      <g transform="rotate(7 428 190)">
        <rect x="400" y="154" width="56" height="56" rx="4" fill="#f2c230" />
        <path d="M411 172h34M411 184h24M411 196h18" stroke="#1f1d5c" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* mug */}
      <rect x="452" y="318" width="34" height="40" rx="6" fill="#14b8a6" />
      <path d="M486 328h6a8 8 0 010 16h-6" fill="none" stroke="#14b8a6" strokeWidth="5" />
      <path d="M462 304c-6-8 6-12 0-20M476 306c-6-8 6-12 0-20" stroke="#94a3b8" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* books */}
      <rect x="498" y="330" width="116" height="28" rx="4" fill="#5b3df5" />
      <rect x="506" y="340" width="100" height="4" rx="2" fill="#fff" opacity=".45" />
      <rect x="508" y="302" width="96" height="28" rx="4" fill="#f2c230" />
      <rect x="516" y="312" width="80" height="4" rx="2" fill="#1f1d5c" opacity=".35" />
      <rect x="502" y="274" width="104" height="28" rx="4" fill="#ff7a59" />
      <rect x="510" y="284" width="88" height="4" rx="2" fill="#fff" opacity=".5" />
    </svg>
  );
}