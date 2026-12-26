"use client";

import { useState } from "react";

const tabs = [
  {
    id: "renovation",
    label: "Renovation",
    headline: "Floors, paving and surfaces, rebuilt properly",
    text: "We restore worn floors, relay damaged paving and clean up after construction, so the space is ready to use.",
    points: ["Post-construction cleaning", "Terrazzo and tile restoration", "Cabro installation"],
    links: [
      { name: "Post-construction cleaning", href: "/post-construction-cleaning" },
      { name: "Cabro installation", href: "/cabro-installation" },
      { name: "Terrazzo cleaning", href: "/terrazzo-cleaning" },
    ],
  },
  {
    id: "cabro",
    label: "Cabro",
    headline: "Cabro that stays level under real traffic",
    text: "We lay driveways and parking with proper ground preparation, and we clean and restore cabro that is already down.",
    points: ["Supply and installation", "Cabro cleaning and restoration", "Drainage and edging"],
    links: [
      { name: "Cabro installation", href: "/cabro-installation" },
      { name: "Cabro cleaning", href: "/services/cabro-cleaning" },
    ],
  },
  {
    id: "landscaping",
    label: "Landscaping",
    headline: "Gardens that grow and need less upkeep",
    text: "Lawns, hedges and flowerbeds planned around your soil, sun and how you use the space.",
    points: ["Lawn installation", "Hedging and flowerbeds", "Garden design and maintenance"],
    links: [{ name: "Landscaping", href: "/landscaping" }],
  },
  {
    id: "cleaning",
    label: "Cleaning",
    headline: "Deep cleaning for homes and offices",
    text: "Sofas, carpets, mattresses, windows, tiles and offices, cleaned with the right method for each surface.",
    points: ["Sofa and carpet cleaning", "House and office cleaning", "Window and tile cleaning"],
    links: [
      { name: "Sofa cleaning", href: "/services/sofa-cleaning" },
      { name: "Office cleaning", href: "/commercial/office-cleaning" },
      { name: "Window cleaning", href: "/window-cleaning" },
    ],
  },
];

export default function ServiceSwitcher() {
  const [activeId, setActiveId] = useState("renovation");
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <div>
      <div role="tablist" className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(tab.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                selected
                  ? "bg-emerald-800 text-white"
                  : "border border-stone-300 bg-white text-stone-700 hover:border-emerald-700"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        key={active.id}
        role="tabpanel"
        className="mt-8 grid gap-10 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-stone-200 md:grid-cols-2 md:p-12 animate-[fadeIn_0.35s_ease-out]"
      >
        <div>
          <h3 className="text-2xl font-bold text-stone-900 sm:text-3xl">{active.headline}</h3>
          <p className="mt-4 leading-relaxed text-stone-600">{active.text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {active.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg bg-stone-100 px-4 py-2 text-sm font-medium text-stone-800 hover:bg-emerald-50 hover:text-emerald-800"
              >
                {l.name} →
              </a>
            ))}
          </div>
        </div>
        <ul className="space-y-4 self-center">
          {active.points.map((p) => (
            <li key={p} className="flex items-center gap-4 border-b border-stone-100 pb-4 text-stone-800">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800">
                ✓
              </span>
              <span className="font-medium">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}