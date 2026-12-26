"use client";

import { useRef, useState } from "react";

type Props = {
  before: string;
  after: string;
  alt: string;
  beforeLabel?: string;
  afterLabel?: string;
};

export default function BeforeAfter({
  before,
  after,
  alt,
  beforeLabel = "Before",
  afterLabel = "After",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
  };

  return (
    <div
      ref={ref}
      className="relative h-80 w-full touch-none select-none overflow-hidden rounded-2xl sm:h-[28rem]"
      onPointerDown={(e) => {
        setDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging) updateFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      {/* After image (full width, underneath) */}
      <img
        src={after}
        alt={alt}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Before image, clipped to the left of the divider */}
      <img
        src={before}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />

      {/* Labels */}
      <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
        {beforeLabel}
      </span>
      <span className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
        {afterLabel}
      </span>

      {/* Divider and handle */}
      <div
        className="absolute inset-y-0 w-0.5 bg-white"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      />
      <div
        role="slider"
        tabIndex={0}
        aria-label="Compare before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
        style={{ left: `${pos}%` }}
      >
        <span className="text-slate-700">⇆</span>
      </div>
    </div>
  );
}