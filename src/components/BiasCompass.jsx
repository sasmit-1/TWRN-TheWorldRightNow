import { useMemo } from "react";

const BIAS_LABELS = [
  { pos: 0, label: "State Left" },
  { pos: 25, label: "Left" },
  { pos: 50, label: "Neutral" },
  { pos: 75, label: "Right" },
  { pos: 100, label: "State Right" },
];

const BIAS_COLORS = {
  "state-controlled": "#8b0000",
  "left": "#4a6fa5",
  "center-left": "#5a8fba",
  "center": "#c9a84c",
  "neutral": "#c9a84c",
  "center-right": "#b8753d",
  "right": "#b85c38",
  "nationalist": "#7b5ea7",
  "left-nationalist": "#5d7a3e",
};

export default function BiasCompass({ perspectives }) {
  const sorted = useMemo(
    () => [...perspectives].sort((a, b) => a.biasScore - b.biasScore),
    [perspectives]
  );

  return (
    <div className="space-y-2">
      {/* ─── Spectrum Bar ─── */}
      <div className="relative h-3 rounded-full overflow-hidden"
        style={{
          background: "linear-gradient(90deg, #4a6fa5 0%, #5a8fba 25%, #c9a84c 50%, #b8753d 75%, #8b0000 100%)",
          opacity: 0.3,
        }}
      />

      {/* ─── Country Dots on the spectrum ─── */}
      <div className="relative h-8">
        {sorted.map((p) => (
          <div
            key={p.country}
            className="absolute flex flex-col items-center transition-all duration-500"
            style={{ left: `${p.biasScore}%`, transform: "translateX(-50%)" }}
          >
            <div
              className="w-3 h-3 rounded-full border-2 border-[#f4ecd8] shadow-md"
              style={{ backgroundColor: BIAS_COLORS[p.bias] || "#c9a84c" }}
              title={`${p.country}: ${p.bias} (${p.biasScore})`}
            />
            <span
              className="text-[8px] text-[#f4ecd8]/70 mt-0.5 whitespace-nowrap"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {p.country}
            </span>
          </div>
        ))}
      </div>

      {/* ─── Scale Labels ─── */}
      <div className="relative h-3">
        {BIAS_LABELS.map((l) => (
          <span
            key={l.label}
            className="absolute text-[7px] text-[#f4ecd8]/35 uppercase tracking-wide"
            style={{
              left: `${l.pos}%`,
              transform: "translateX(-50%)",
              fontFamily: "var(--font-serif)",
            }}
          >
            {l.label}
          </span>
        ))}
      </div>
    </div>
  );
}
