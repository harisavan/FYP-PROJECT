// Decorative neon wireframe (pure SVG, no images). Data kept as arrays so the JSX stays short.
const WAVES = [
  ['M-50 420 C 180 340, 280 260, 480 290 C 680 320, 800 240, 1020 220 C 1220 200, 1340 330, 1500 370', 0.35],
  ['M-50 435 C 180 350, 280 270, 480 300 C 680 330, 800 250, 1020 230 C 1220 210, 1340 340, 1500 380', 0.4],
  ['M-50 450 C 180 360, 280 280, 480 310 C 680 340, 800 260, 1020 240 C 1220 220, 1340 350, 1500 390', 0.45],
  ['M-40 460 C 190 380, 290 285, 490 315 C 690 345, 810 265, 1030 255 C 1230 245, 1350 365, 1490 405', 0.55],
  ['M-30 470 C 200 390, 300 290, 500 320 C 700 350, 820 270, 1040 265 C 1240 260, 1360 375, 1490 420', 0.6],
  ['M-20 480 C 210 400, 310 295, 510 325 C 710 355, 830 275, 1050 275 C 1250 275, 1370 385, 1490 435', 0.65],
  ['M0 490 C 220 410, 320 300, 520 330 C 720 360, 840 280, 1060 285 C 1260 290, 1380 395, 1490 450', 0.7],
  ['M20 500 C 230 415, 330 305, 530 335 C 730 365, 850 285, 1070 295 C 1270 305, 1390 405, 1490 465', 0.75],
  ['M40 510 C 240 420, 340 310, 540 340 C 740 370, 860 290, 1080 305 C 1280 320, 1400 415, 1490 480', 0.8],
  ['M60 520 C 250 425, 350 315, 550 345 C 750 375, 870 295, 1090 315 C 1290 335, 1410 425, 1490 495', 0.85],
];

// [x1, y1, x2, y2]
const RIBS = [
  [80, 460, 220, 350], [120, 470, 260, 330], [160, 480, 300, 310], [200, 490, 340, 295], [240, 495, 380, 290], [280, 500, 420, 292], [320, 500, 460, 298], [360, 500, 500, 308],
  [420, 490, 560, 320], [480, 480, 620, 335], [540, 470, 680, 345], [600, 460, 740, 350], [660, 450, 800, 335], [720, 440, 860, 310], [780, 430, 920, 280], [840, 430, 980, 260],
  [900, 435, 1040, 250], [960, 445, 1100, 245], [1020, 455, 1160, 255], [1080, 465, 1220, 275], [1140, 475, 1280, 305], [1200, 485, 1340, 340], [1260, 495, 1400, 375], [1320, 500, 1460, 410],
];

// [cx, cy, r, colour, opacity]
const PARTICLES = [
  [280, 270, 2.5, '#E81CFF', 0.9], [490, 300, 1.5, '#BE29EC', 0.8], [780, 260, 2, '#7B5CFF', 0.85], [1060, 230, 2.5, '#18C8FF', 0.9], [1240, 270, 2, '#00F0FF', 0.8],
];

export default function WireframeMesh() {
  return (
    <div className="wireframe-container pointer-events-none relative mt-4 w-full max-w-[1440px] select-none md:mt-2" aria-hidden="true">
      <svg className="h-[320px] w-full sm:h-[420px] md:h-[500px]" fill="none" preserveAspectRatio="none" viewBox="0 0 1440 500" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="neonGradient" x1="0%" x2="100%" y1="50%" y2="50%">
            <stop offset="0%" stopColor="#E81CFF" stopOpacity="0.95" />
            <stop offset="30%" stopColor="#BE29EC" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#7B5CFF" stopOpacity="0.85" />
            <stop offset="85%" stopColor="#18C8FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id="meshFloorGlow" cx="50%" cy="80%" r="50%">
            <stop offset="0%" stopColor="#7B5CFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect fill="url(#meshFloorGlow)" x="0" y="200" width="1440" height="300" />

        {WAVES.map(([d, o]) => (
          <path key={d} className="line-wave" d={d} opacity={o} stroke="url(#neonGradient)" />
        ))}

        <g opacity="0.4" stroke="url(#neonGradient)" strokeWidth="0.75">
          {RIBS.map(([x1, y1, x2, y2]) => (
            <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} />
          ))}
        </g>

        {PARTICLES.map(([cx, cy, r, fill, opacity]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={fill} opacity={opacity} />
        ))}
      </svg>
    </div>
  );
}