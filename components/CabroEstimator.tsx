"use client";

import { useState } from "react";

// EXAMPLE rate only. Replace with your real supply-and-install rate per sqm.
const RATE_PER_SQM = 1500;

const fmt = (n: number) => `KES ${Math.round(n).toLocaleString("en-KE")}`;

export default function CabroEstimator() {
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");

  const l = parseFloat(length);
  const w = parseFloat(width);
  const valid = l > 0 && w > 0;
  const area = valid ? l * w : 0;
  const low = area * RATE_PER_SQM * 0.95;
  const high = area * RATE_PER_SQM * 1.2;

  return (
    <div className="rounded-3xl bg-stone-900 p-8 text-white md:p-12">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <h3 className="text-2xl font-bold sm:text-3xl">Quick cabro estimate</h3>
          <p className="mt-3 text-stone-300">
            Enter the length and width of the area in metres. You get a rough range straight away,
            then we confirm the exact price after a site visit, since ground condition changes the cost.
          </p>
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm text-stone-300">Length (m)</span>
              <input
                type="number"
                min="0"
                step="0.1"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="mt-1 w-full rounded-xl bg-stone-800 px-4 py-3 text-white ring-1 ring-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </label>
            <label className="block">
              <span className="text-sm text-stone-300">Width (m)</span>
              <input
                type="number"
                min="0"
                step="0.1"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className="mt-1 w-full rounded-xl bg-stone-800 px-4 py-3 text-white ring-1 ring-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </label>
          </div>

          <div className="rounded-2xl bg-stone-800 p-5">
            {valid ? (
              <>
                <p className="text-sm text-stone-400">
                  {area.toFixed(1)} sqm, approximately
                </p>
                <p className="mt-1 text-2xl font-bold text-emerald-400">
                  {fmt(low)} to {fmt(high)}
                </p>
                <p className="mt-2 text-xs text-stone-400">
                  Supply and installation estimate. Final price after site visit.
                </p>
              </>
            ) : (
              <p className="text-sm text-stone-400">Enter both sides to see your estimate.</p>
            )}
          </div>

          <a
            href="https://wa.me/254759993502"
            className="inline-block rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-500"
          >
            Send these measurements on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}