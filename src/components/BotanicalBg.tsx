export function BotanicalBg({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 900"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="circuit" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M0 40 H30 M40 0 V30 M50 40 H80 M40 50 V80" stroke="currentColor" strokeWidth="0.4" opacity="0.35" />
          <circle cx="40" cy="40" r="1.6" fill="currentColor" opacity="0.4" />
          <circle cx="0" cy="40" r="1" fill="currentColor" opacity="0.3" />
          <circle cx="80" cy="40" r="1" fill="currentColor" opacity="0.3" />
        </pattern>
      </defs>

      {/* subtle circuit wash */}
      <rect width="1440" height="900" fill="url(#circuit)" className="text-sage-deep" opacity="0.25" />

      {/* Left fern */}
      <g className="text-sage-deep sway-slow" style={{ transformOrigin: "80px 100px" }} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M80 100 Q90 400 60 780" fill="none" />
        {Array.from({ length: 14 }).map((_, i) => {
          const y = 130 + i * 46;
          const len = 60 + i * 4;
          return (
            <g key={i}>
              <path d={`M${78 - i * 0.5} ${y} Q${78 - len / 2} ${y - 18} ${78 - len} ${y + 4}`} fill="none" opacity="0.7" />
              <path d={`M${82 + i * 0.5} ${y + 20} Q${82 + len / 2} ${y + 2} ${82 + len} ${y + 24}`} fill="none" opacity="0.7" />
            </g>
          );
        })}
      </g>

      {/* Right vine */}
      <g className="text-moss sway-med" style={{ transformOrigin: "1360px 60px" }} stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" fill="none">
        <path d="M1360 40 Q1300 260 1370 480 T1320 860" />
        {Array.from({ length: 10 }).map((_, i) => {
          const y = 90 + i * 78;
          const x = 1345 + (i % 2 === 0 ? -18 : 18);
          return (
            <g key={i} opacity="0.75">
              <ellipse cx={x} cy={y} rx="22" ry="9" transform={`rotate(${i % 2 === 0 ? -35 : 35} ${x} ${y})`} />
              <path d={`M${x - 22} ${y} L${x + 22} ${y}`} strokeWidth="0.5" />
            </g>
          );
        })}
      </g>

      {/* Floating leaves */}
      <g className="text-sage-deep" fill="currentColor" opacity="0.5">
        <path d="M320 200 Q360 180 380 220 Q360 240 320 200 Z" />
        <path d="M1100 640 Q1140 620 1160 660 Q1140 680 1100 640 Z" opacity="0.4" />
        <path d="M900 140 Q940 120 960 160 Q940 180 900 140 Z" opacity="0.35" />
        <path d="M540 720 Q580 700 600 740 Q580 760 540 720 Z" opacity="0.35" />
      </g>

      {/* Neural node lines woven in */}
      <g className="text-moss" stroke="currentColor" strokeWidth="0.6" opacity="0.35" fill="none">
        <path d="M220 500 Q400 460 560 520 T900 480 T1240 540" />
        <circle cx="220" cy="500" r="2" fill="currentColor" />
        <circle cx="560" cy="520" r="2" fill="currentColor" />
        <circle cx="900" cy="480" r="2" fill="currentColor" />
        <circle cx="1240" cy="540" r="2" fill="currentColor" />
      </g>
    </svg>
  );
}
