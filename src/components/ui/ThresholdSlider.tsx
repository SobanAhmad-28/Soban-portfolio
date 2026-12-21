"use client";

import { useState } from "react";

// Interactive threshold trade-off for the churn case study. Only the
// 0.35 point is measured (final model); other positions show direction
// in words, never invented numbers.
export default function ThresholdSlider() {
  const [value, setValue] = useState(35);
  const threshold = value / 100;
  const measured = value === 35;

  const direction =
    value < 35
      ? "Lower than measured: catches more leavers, raises more false alarms, precision falls."
      : value > 35
        ? "Higher than measured: fewer false alarms, more leavers missed, recall falls."
        : "The measured final model. Missing a leaver was ranked costlier than a false alarm.";

  return (
    <div className="rounded-[18px] border border-outline-variant bg-surface-container-lowest p-6 sm:p-7">
      <h3 className="font-display text-xl font-semibold tracking-tight text-on-surface sm:text-2xl">
        Move the threshold. Watch the trade-off.
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant">
        Lower threshold catches more leavers and raises more false alarms. The
        marked point is the measured final model.
      </p>

      <label
        htmlFor="threshold-slider"
        className="mt-6 block font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant"
      >
        Threshold{" "}
        <span className="text-base font-semibold tracking-normal text-on-surface">
          {threshold.toFixed(2)}
        </span>
        {measured ? <span className="ml-2 text-primary">· measured</span> : null}
      </label>
      <input
        id="threshold-slider"
        type="range"
        min={10}
        max={90}
        step={5}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="mt-3 w-full accent-[#ff4d3d]"
        aria-describedby="threshold-direction"
      />
      <div className="mt-1.5 flex justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
        <span>0.10 · catch more</span>
        <span className="text-primary">0.35 · measured</span>
        <span>0.90 · fewer alarms</span>
      </div>

      <p
        id="threshold-direction"
        className="mt-5 text-sm leading-relaxed text-on-surface-variant"
        aria-live="polite"
      >
        {direction}
      </p>

      <div className="mt-6 grid grid-cols-3 gap-4">
        {[
          { value: "77.64%", label: "Accuracy at 0.35" },
          { value: "71.39%", label: "Churn recall at 0.35" },
          { value: "56.21%", label: "Precision at 0.35" },
        ].map((metric) => (
          <div key={metric.label} className="border-t border-outline-variant pt-4">
            <p className="font-display text-2xl font-semibold tracking-tight text-on-surface sm:text-[28px]">
              {metric.value.replace("%", "")}
              <span className="text-primary">%</span>
            </p>
            <p className="mt-0.5 text-xs text-on-surface-variant">{metric.label}</p>
          </div>
        ))}
      </div>

      <p className="mt-5 font-mono text-[11px] uppercase leading-[1.9] tracking-[0.08em] text-on-surface-variant">
        Only the 0.35 point is measured. Other positions show direction, not
        invented numbers.
      </p>
    </div>
  );
}
