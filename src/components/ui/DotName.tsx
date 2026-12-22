"use client";

// Footer dot-matrix name, researched from TrenTorch footer style:
// 7-row grid filling container width, big letter dots over faint grid
// dots, each dot pulses ink -> red -> ink on a 4s staggered cycle,
// red square full stop. Own name, own glyphs.
const FONT: Record<string, string[]> = {
  S: ["0111", "1000", "1000", "0111", "0001", "0001", "1110"],
  O: ["0110", "1001", "1001", "1001", "1001", "1001", "0110"],
  B: ["1110", "1001", "1001", "1110", "1001", "1001", "1110"],
  A: ["0110", "1001", "1001", "1111", "1001", "1001", "1001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  H: ["1001", "1001", "1001", "1111", "1001", "1001", "1001"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  D: ["1110", "1001", "1001", "1001", "1001", "1001", "1110"],
  " ": ["000", "000", "000", "000", "000", "000", "000"],
};

const NAME = "SOBAN AHMAD";
const ROWS = Array.from({ length: 7 }, (_, r) =>
  NAME.split("")
    .map((ch) => FONT[ch][r] + "0")
    .join("")
);
const COLS = ROWS[0].length;

export default function DotName() {
  const cell = 10;
  const w = (COLS + 1) * cell;
  const h = 7 * cell;
  return (
    <div className="select-none" role="img" aria-label="Soban Ahmad.">
      <style>{`
        @keyframes dot-pulse {
          0% { fill: var(--dot-ink); transform: scale(1); }
          12% { fill: var(--dot-accent); transform: scale(1.25); }
          25%, 100% { fill: var(--dot-ink); transform: scale(1); }
        }
        .dot-name {
          --dot-ink: #edeae2;
          --dot-accent: #e8473c;
          --dot-faint: #343433;
        }
        [data-theme="light"] .dot-name {
          --dot-ink: #171820;
          --dot-accent: #d11f1f;
          --dot-faint: #d6d6d7;
        }
        .dot-letter {
          fill: var(--dot-ink);
          transform-box: fill-box;
          transform-origin: center;
          animation: dot-pulse 4s ease-in-out infinite;
        }
        .dot-faint { fill: var(--dot-faint); }
        @media (prefers-reduced-motion: reduce) {
          .dot-letter { animation: none; }
        }
      `}</style>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="dot-name h-auto w-full"
        aria-hidden="true"
      >
        {ROWS.map((row, y) =>
          row.split("").map((v, x) => {
            const cx = x * cell + cell / 2;
            const cy = y * cell + cell / 2;
            if (v !== "1") {
              return (
                <circle
                  key={`${x}-${y}`}
                  cx={cx}
                  cy={cy}
                  r={1.3}
                  className="dot-faint"
                />
              );
            }
            return (
              <circle
                key={`${x}-${y}`}
                cx={cx}
                cy={cy}
                r={4}
                className="dot-letter"
                style={{
                  animationDelay: `${(((x * 31 + y * 17) % 240) / 100).toFixed(2)}s`,
                }}
              />
            );
          })
        )}
        <rect
          x={COLS * cell + 1}
          y={6 * cell + 1}
          width={8}
          height={8}
          fill="#e8473c"
        />
      </svg>
    </div>
  );
}
