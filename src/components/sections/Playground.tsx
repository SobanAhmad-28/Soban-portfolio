"use client";

import { useMemo, useState } from "react";
import { CHURN_P, CHURN_Y } from "@/data/churnPredictions";

// ML Playground: exact confusion matrix and metrics from the real
// 1,409 test predictions at every threshold. Recall leads, because
// the goal is catching potential churners.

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
      
    </section>
  );
}
