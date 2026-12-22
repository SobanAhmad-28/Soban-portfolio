"use client";

import { useEffect, useMemo, useState } from "react";
import { CHURN_P, CHURN_Y } from "@/data/churnPredictions";

// ML Playground: exact confusion matrix and metrics from the real
// 1,409 test predictions at every threshold. Recall leads, because
// the goal is catching potential churners.

const GD_DATA: Array<[number, number]> = [
  [0.5, 1.2], [1, 1.8], [1.5, 3.1], [2, 3.9], [2.5, 5.2],
  [3, 5.8], [3.5, 7.1], [4, 7.9], [4.5, 9.2], [5, 9.8],
];

function GradientDescent() {
  const [w, setW] = useState(0);
  const [iter, setIter] = useState(0);
  const [eta, setEta] = useState(0.02);
  const [playing, setPlaying] = useState(false);
  const loss = GD_DATA.reduce((a, [x, y]) => a + (w * x - y) ** 2, 0) / GD_DATA.length;
  const grad = (2 / GD_DATA.length) * GD_DATA.reduce((a, [x, y]) => a + (w * x - y) * x, 0);
  const diverged = !Number.isFinite(w) || Math.abs(w) > 6;
  const converged = Math.abs(grad) < 0.1 && iter > 0;
  const step = () => {
    if (diverged || converged) return;
    setW((v) => v - eta * grad);
    setIter((v) => v + 1);
  };
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(step, 400);
    return () => clearInterval(id);
  });
  useEffect(() => { if (diverged || converged) setPlaying(false); }, [diverged, converged]);
  const reset = () => { setW(0); setIter(0); setPlaying(false); };
  const X = (x: number) => 30 + x * 56;
  const Y = (y: number) => 250 - y * 21;
  return (
    <div className="mt-6 rounded-2xl border border-outline-variant bg-surface-container p-6">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
        02 · Gradient descent · Synthetic data
      </p>
      <p className="mt-2 max-w-2xl text-sm text-on-surface-variant">
        Synthetic data, clearly labelled — unlike the churn demo above, nothing
        here is a project result. Model ŷ = w·x, loss is mean squared error.
      </p>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <svg viewBox="0 0 360 270" role="img" aria-label="Gradient descent line fitting synthetic points" className="w-full">
          <line x1={X(0)} y1={Y(0)} x2={X(5.5)} y2={Y(0)} stroke="currentColor" opacity={0.3} />
          <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(11)} stroke="currentColor" opacity={0.3} />
          {GD_DATA.map(([x, y]) => (
            <g key={x}>
              <line x1={X(x)} y1={Y(y)} x2={X(x)} y2={Y(Math.min(11, Math.max(0, w * x)))} stroke="#ff4d3d" strokeDasharray="3 3" opacity={0.5} />
              <circle cx={X(x)} cy={Y(y)} r={4} fill="currentColor" />
            </g>
          ))}
          <line x1={X(0)} y1={Y(0)} x2={X(5.5)} y2={Y(Math.min(11, Math.max(0, w * 5.5)))} stroke="#ff4d3d" strokeWidth={2.5} />
          <text x={X(4.2)} y={266} fontSize={11} fill="currentColor" opacity={0.7}>input x (synthetic)</text>
        </svg>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-on-surface-variant">Learning rate η</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {[0.005, 0.02, 0.08, 0.15].map((v) => (
              <button key={v} onClick={() => { setEta(v); if (diverged) reset(); }} aria-pressed={eta === v}
                className={`min-h-11 rounded-full border px-4 font-mono text-sm ${eta === v ? "border-primary text-primary" : "border-outline-variant"}`}>
                {v}
              </button>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={step} disabled={diverged || converged} className="min-h-11 rounded-full bg-on-surface px-5 text-sm font-medium text-surface disabled:opacity-40">Step</button>
            <button onClick={() => setPlaying((v) => !v)} disabled={diverged || converged} className="min-h-11 rounded-full border border-outline px-5 text-sm disabled:opacity-40">{playing ? "Pause" : "Play"}</button>
            <button onClick={reset} className="min-h-11 rounded-full border border-outline px-5 text-sm">Reset</button>
          </div>
          <p className="mt-5 font-mono text-sm tabular-nums">
            Iteration {iter} · w {w.toFixed(3)} · Loss {loss.toFixed(3)} · ∂L/∂w {grad.toFixed(3)}
          </p>
          <p className="mt-2 text-sm text-on-surface-variant">
            {diverged ? "Diverged — learning rate too high. Reset or lower η."
              : converged ? "Converged — gradient near zero, w ≈ 2."
              : "Try η = 0.15 to watch it diverge."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Playground() {
  const [th, setTh] = useState(0.35);
  const m = useMemo(() => {
    let tp = 0, fn = 0, fp = 0, tn = 0;
    CHURN_Y.forEach((y, i) => {
      const pred = CHURN_P[i] >= th ? 1 : 0;
      if (y && pred) tp++;
      else if (y) fn++;
      else if (pred) fp++;
      else tn++;
    });
    const precision = tp / (tp + fp);
    const recall = tp / (tp + fn);
    return {
      tp, fn, fp, tn,
      accuracy: ((tp + tn) / CHURN_Y.length) * 100,
      precision: precision * 100,
      recall: recall * 100,
      f1: ((2 * precision * recall) / (precision + recall)) * 100,
    };
  }, [th]);

  const cells: Array<[string, number]> = [
    ["TP · caught", m.tp],
    ["FN · missed", m.fn],
    ["FP · false alarm", m.fp],
    ["TN · correctly kept", m.tn],
  ];

  return (
    <section className="mx-auto max-w-[1120px] px-4 py-14 sm:px-6 sm:py-16 lg:py-24">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
        ■ ML Playground
      </p>
      <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
        Move the threshold, <em className="font-serif-accent font-normal">see the trade-off.</em>
      </h2>
      <p className="mt-3 max-w-2xl text-on-surface-variant">
        Real test data: 1,409 customers from the churn model. Every number
        below is calculated live from the actual predictions.
      </p>
      <div className="mt-8 rounded-2xl border border-outline-variant bg-surface-container p-6">
        <label className="font-mono text-xs uppercase tracking-[0.12em] text-on-surface-variant">
          Threshold <span className="text-primary">{th.toFixed(2)}</span>
          <input
            type="range"
            min={0.1}
            max={0.9}
            step={0.01}
            value={th}
            onChange={(e) => setTh(Number(e.target.value))}
            className="mt-3 w-full accent-[#ff4d3d]"
            aria-label="Classification threshold"
          />
        </label>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-on-surface-variant">
              Confusion matrix
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {cells.map(([label, value]) => (
                <div key={label} className="rounded-xl border border-outline-variant p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-on-surface-variant">
                    {label}
                  </p>
                  <p className="mt-1 text-3xl font-semibold tabular-nums">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-on-surface-variant">
              Recall · leavers caught
            </p>
            <p className="text-5xl font-semibold tabular-nums">{m.recall.toFixed(2)}%</p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.1em] text-on-surface-variant">
              F1 {m.f1.toFixed(2)}% · Precision {m.precision.toFixed(2)}% ·
              Accuracy {m.accuracy.toFixed(2)}%
            </p>
            <p className="mt-3 text-sm text-on-surface-variant">
              {th === 0.35
                ? "0.35 is the chosen operating point — more leavers caught, more false alarms."
                : "Lower threshold catches more leavers; higher threshold means fewer false alarms."}
            </p>
          </div>
        </div>
      </div>
      <GradientDescent />
    </section>
  );
}
