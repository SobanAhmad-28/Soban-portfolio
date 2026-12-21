"use client";

// Dot-matrix name, TrenTorch-footer inspired: big dots spell the name over a
// faint grid of small dots, some dots lime, with a lime square full stop.
// Lime dots twinkle on a staggered CSS animation; hover brightens them.
const FONT: Record<string, string[]> = {
  S: ["01110", "10001", "10000", "01110", "00001", "10001", "01110"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  D: ["11100", "10010", "10001", "10001", "10001", "10010", "11100"],
  " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"],
};

const NAME = "SOBAN AHMAD";
const ROWS = Array.from({ length: 7 }, (_, r) =>
  NAME.split("").map((ch) => FONT[ch][r] + "0").join("")
);
const COLS = ROWS[0].length;

// Deterministic pseudo-random so server and client render the same dots.
function isLime(x: number, y: number) {
  return ((x * 31 + y * 17) % 100) < 22;
}

export default function DotName() {
  const cell = 26;
  const w = COLS * cell + 40;
  const h = 7 * cell;
  return (
    <div className="group select-none" role="img" aria-label="Soban Ahmad">
      <style>{`
        @keyframes dot-twinkle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.25; }
        }
        .dot-lime { animation: dot-twinkle 2.6s ease-in-out infinite; }
        .dot-main { fill: #f5f2ec; transition: filter .25s ease; }
        .dot-grid { fill: #3a3a36; }
        [data-theme="light"] .dot-main { fill: #161513; }
        [data-theme="light"] .dot-grid { fill: #d8d2c4; }
        .group:hover .dot-lime { filter: brightness(1.35) drop-shadow(0 0 8px rgba(255,77,61,0.95)); }
        .group:hover .dot-main { filter: brightness(1.25) drop-shadow(0 0 5px rgba(255,77,61,0.45)); }
        @media (prefers-reduced-motion: reduce) {
          .dot-lime { animation: none; }
        }
      `}</style>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" aria-hidden="true">
        {ROWS.map((row, y) =>
          row.split("").map((v, x) => {
            const cx = x * cell + cell / 2;
            const cy = y * cell + cell / 2;
            if (v !== "1") {
              return <circle key={`${x}-${y}`} cx={cx} cy={cy} r={4} className="dot-grid" />;
            }
            const lime = isLime(x, y);
            return (
              <circle
                key={`${x}-${y}`}
                cx={cx}
                cy={cy}
                r={10}
                fill={lime ? "#ff4d3d" : undefined} className={lime ? "dot-lime" : "dot-main"}
                style={lime ? { animationDelay: `${((x * 7 + y * 13) % 26) / 10}s` } : undefined}
              />
            );
          })
        )}
        <rect x={COLS * cell + 4} y={6 * cell + 2} width={18} height={18} fill="#ff4d3d" />
      </svg>
    </div>
  );
}
