import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  X,
  MapPin,
  ShieldCheck,
  ShieldAlert,
  Newspaper,
  ExternalLink,
  Link2,
  AlertTriangle,
  BarChart3,
} from "lucide-react";
import BiasCompass from "./BiasCompass";

const BIAS_COLORS = {
  "state-controlled": { bg: "bg-[#8b0000]/15", text: "text-[#a52a2a]", border: "border-[#8b0000]/30" },
  "left": { bg: "bg-[#4a6fa5]/15", text: "text-[#4a6fa5]", border: "border-[#4a6fa5]/30" },
  "center-left": { bg: "bg-[#5a8fba]/15", text: "text-[#5a8fba]", border: "border-[#5a8fba]/30" },
  "center": { bg: "bg-[#c9a84c]/15", text: "text-[#c9a84c]", border: "border-[#c9a84c]/30" },
  "neutral": { bg: "bg-[#c9a84c]/15", text: "text-[#c9a84c]", border: "border-[#c9a84c]/30" },
  "center-right": { bg: "bg-[#b8753d]/15", text: "text-[#b8753d]", border: "border-[#b8753d]/30" },
  "right": { bg: "bg-[#b85c38]/15", text: "text-[#b85c38]", border: "border-[#b85c38]/30" },
  "nationalist": { bg: "bg-[#7b5ea7]/15", text: "text-[#7b5ea7]", border: "border-[#7b5ea7]/30" },
  "left-nationalist": { bg: "bg-[#5d7a3e]/15", text: "text-[#5d7a3e]", border: "border-[#5d7a3e]/30" },
};

function getBiasStyle(bias) {
  return BIAS_COLORS[bias] || BIAS_COLORS["center"];
}

export default function NarrativePanel({ topic, onClose, onFlyTo }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!panelRef.current || !topic) return;
    const panel = panelRef.current;
    const items = panel.querySelectorAll(".np-animate");

    gsap.fromTo(panel, { xPercent: 100, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.5, ease: "power3.out" });
    gsap.fromTo(items, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out", stagger: 0.05, delay: 0.15 });
  }, [topic]);

  const handleClose = () => {
    if (!panelRef.current) return onClose();
    gsap.to(panelRef.current, { xPercent: 100, opacity: 0, duration: 0.3, ease: "power3.in", onComplete: onClose });
  };

  if (!topic) return null;

  const divergenceColor =
    topic.divergenceScore >= 80 ? "text-[#a52a2a]" :
    topic.divergenceScore >= 60 ? "text-[#c9a84c]" :
    "text-[#5d7a3e]";

  return (
    <div
      ref={panelRef}
      className="absolute top-4 right-4 bottom-4 z-40 w-[420px] flex flex-col rounded-sm overflow-hidden"
      style={{
        background: "linear-gradient(180deg, rgba(30,20,15,0.97), rgba(18,12,8,0.98))",
        border: "2px solid rgba(74,54,35,0.6)",
        boxShadow: "-8px 0 30px rgba(0,0,0,0.5)",
      }}
    >
      {/* ─── Header ─── */}
      <div className="np-animate px-5 pt-4 pb-3 border-b-2 border-[#4a3623]/50 flex items-start justify-between">
        <div className="flex-1 mr-3">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-sm border border-[#c9a84c]/30 text-[#c9a84c]"
              style={{ fontFamily: "var(--font-serif)" }}>
              {topic.category}
            </span>
            <span className="text-[9px] text-[#f4ecd8]/40">{topic.date}</span>
          </div>
          <h2 className="text-[15px] leading-snug text-[#f4ecd8]" style={{ fontFamily: "var(--font-serif)" }}>
            {topic.topic}
          </h2>
        </div>
        <button onClick={handleClose} className="p-1.5 rounded-sm hover:bg-[#f4ecd8]/10 transition-colors cursor-pointer">
          <X size={16} className="text-[#f4ecd8]/60" />
        </button>
      </div>

      {/* ─── Divergence + Bias Compass ─── */}
      <div className="np-animate px-5 py-3 border-b border-[#4a3623]/30 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle size={12} className={divergenceColor} />
            <span className="text-[10px] uppercase tracking-widest text-[#f4ecd8]/50" style={{ fontFamily: "var(--font-serif)" }}>
              Narrative Divergence
            </span>
          </div>
          <span className={`text-lg font-bold ${divergenceColor}`} style={{ fontFamily: "var(--font-serif)" }}>
            {topic.divergenceScore}%
          </span>
        </div>
        {/* Divergence bar */}
        <div className="h-1.5 rounded-full bg-[#4a3623]/30 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${topic.divergenceScore}%`,
              background: topic.divergenceScore >= 80
                ? "linear-gradient(90deg, #c9a84c, #8b0000)"
                : topic.divergenceScore >= 60
                ? "linear-gradient(90deg, #5d7a3e, #c9a84c)"
                : "linear-gradient(90deg, #5d7a3e, #5a8fba)",
            }}
          />
        </div>
        {/* Bias spectrum */}
        <BiasCompass perspectives={topic.perspectives} />
      </div>

      {/* ─── Perspectives ─── */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        <div className="np-animate flex items-center gap-2 mb-1">
          <BarChart3 size={12} className="text-[#c9a84c]" />
          <span className="text-[10px] uppercase tracking-widest text-[#c9a84c]" style={{ fontFamily: "var(--font-serif)" }}>
            Country Perspectives ({topic.perspectives.length})
          </span>
        </div>

        {topic.perspectives.map((p) => {
          const style = getBiasStyle(p.bias);
          return (
            <div
              key={p.country}
              className="np-animate rounded-sm border border-[#4a3623]/30 bg-[#1e140f]/60 overflow-hidden"
            >
              {/* Country header */}
              <div
                className="flex items-center justify-between px-3.5 py-2 border-b border-[#4a3623]/20 cursor-pointer hover:bg-[#f4ecd8]/5 transition-colors"
                onClick={() => onFlyTo && onFlyTo(p.lat, p.lng)}
              >
                <div className="flex items-center gap-2">
                  <MapPin size={10} className="text-[#8b0000]" />
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-[#f4ecd8]/80">
                    {p.country}
                  </span>
                  <span className="text-[8px] text-[#f4ecd8]/30 uppercase tracking-wider">{p.region}</span>
                </div>
                <span className={`text-[8px] uppercase tracking-widest px-1.5 py-0.5 rounded-sm border ${style.bg} ${style.text} ${style.border}`}>
                  {p.bias}
                </span>
              </div>

              {/* Content */}
              <div className="px-3.5 py-2.5 space-y-2">
                <h4 className="text-[12px] leading-snug text-[#f4ecd8]/90" style={{ fontFamily: "var(--font-serif)" }}>
                  {p.headline}
                </h4>
                <p className="text-[11px] text-[#f4ecd8]/50 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
                  {p.summary}
                </p>

                {/* Sources */}
                <div className="flex items-center gap-2 pt-1">
                  <Link2 size={8} className="text-[#c9a84c]/40" />
                  {p.sources.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[9px] text-[#c9a84c]/50 hover:text-[#c9a84c] transition-colors flex items-center gap-0.5"
                    >
                      {s.name}
                      <ExternalLink size={7} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── Bias Summary ─── */}
      <div className="np-animate px-5 py-3 border-t border-[#4a3623]/40">
        <div className="flex items-center gap-1.5 mb-1.5">
          <Newspaper size={10} className="text-[#c9a84c]" />
          <span className="text-[9px] uppercase tracking-widest text-[#c9a84c]" style={{ fontFamily: "var(--font-serif)" }}>
            Bias Analysis
          </span>
        </div>
        <p className="text-[10px] text-[#f4ecd8]/45 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
          {topic.biasSummary}
        </p>
      </div>
    </div>
  );
}
