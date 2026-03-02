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
} from "lucide-react";

export default function CountryPanel({ event, onClose }) {
  const panelRef = useRef(null);

  // Animate in
  useEffect(() => {
    if (!panelRef.current || !event) return;
    const panel = panelRef.current;
    const items = panel.querySelectorAll(".cp-animate");

    gsap.fromTo(
      panel,
      { xPercent: 100, opacity: 0 },
      { xPercent: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
    );
    gsap.fromTo(
      items,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", stagger: 0.06, delay: 0.15 }
    );
  }, [event]);

  const handleClose = () => {
    if (!panelRef.current) return onClose();
    gsap.to(panelRef.current, {
      xPercent: 100,
      opacity: 0,
      duration: 0.3,
      ease: "power3.in",
      onComplete: onClose,
    });
  };

  if (!event) return null;

  const isHighTrust = event.trust_score >= 75;

  return (
    <div
      ref={panelRef}
      className="absolute top-16 right-4 bottom-16 z-40 w-[380px] flex flex-col rounded-sm overflow-hidden"
      style={{
        background: "linear-gradient(145deg, rgba(244,236,216,0.95), rgba(230,203,168,0.92))",
        border: "2px solid rgba(74, 54, 35, 0.6)",
        boxShadow: "-8px 0 30px rgba(0,0,0,0.4), inset 0 0 40px rgba(201,168,76,0.05)",
        transform: "perspective(1200px) rotateY(-2deg)",
        transformOrigin: "right center",
      }}
    >
      {/* ─── Header ─── */}
      <div className="cp-animate px-5 pt-4 pb-3 border-b-2 border-[#4a3623]/40 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <MapPin size={14} className="text-[#8b0000]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5d4037]" style={{ fontFamily: "var(--font-serif)" }}>
              {event.country}
            </span>
            <span className="text-[8px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm border border-[#5d4037]/20 text-[#5d4037]/60">
              {event.region}
            </span>
          </div>
          <div className="text-[10px] text-[#5d4037]/50">
            {event.lat.toFixed(2)}°N, {event.lng.toFixed(2)}°E
          </div>
        </div>
        <button onClick={handleClose} className="p-1.5 rounded-sm hover:bg-[#4a3623]/10 transition-colors cursor-pointer">
          <X size={16} className="text-[#5d4037]" />
        </button>
      </div>

      {/* ─── Content ─── */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {/* Headline + Trust */}
        <div className="cp-animate">
          <h2 className="text-lg leading-snug text-[#3e2723] mb-2" style={{ fontFamily: "var(--font-serif)" }}>
            {event.headline}
          </h2>
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border ${
              isHighTrust
                ? "bg-[#3e5a2e]/15 text-[#3e5a2e] border-[#3e5a2e]/30"
                : "bg-[#8b0000]/10 text-[#8b0000] border-[#8b0000]/30"
            }`}
          >
            {isHighTrust ? <ShieldCheck size={12} /> : <ShieldAlert size={12} />}
            Trust Score: {event.trust_score}%
          </div>
        </div>

        {/* Divider */}
        <div className="cp-animate flex items-center gap-3">
          <div className="flex-1 h-px bg-[#4a3623]/20" />
          <Newspaper size={12} className="text-[#c9a84c]" />
          <div className="flex-1 h-px bg-[#4a3623]/20" />
        </div>

        {/* Summary */}
        <div className="cp-animate">
          <h3 className="text-[10px] uppercase tracking-widest text-[#c9a84c] mb-2" style={{ fontFamily: "var(--font-serif)" }}>
            Intelligence Report
          </h3>
          <p className="text-sm text-[#3e2723]/85 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
            {event.summary}
          </p>
        </div>

        {/* Citation Sources */}
        {event.sources && event.sources.length > 0 && (
          <div className="cp-animate space-y-2">
            <h3 className="text-[10px] uppercase tracking-widest text-[#c9a84c] mb-2 flex items-center gap-1.5" style={{ fontFamily: "var(--font-serif)" }}>
              <Link2 size={10} />
              Source Citations
            </h3>
            {event.sources.map((source) => (
              <a
                key={source.name}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex items-center justify-between px-3 py-2.5 rounded-sm
                  bg-[#4a3623]/5 border border-[#4a3623]/15
                  hover:bg-[#4a3623]/10 hover:border-[#c9a84c]/30
                  transition-all duration-200 group
                "
              >
                <span className="text-xs text-[#3e2723]/70 group-hover:text-[#3e2723]" style={{ fontFamily: "var(--font-body)" }}>
                  {source.name}
                </span>
                <ExternalLink size={11} className="text-[#c9a84c]/40 group-hover:text-[#c9a84c]" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* ─── Footer ─── */}
      <div className="cp-animate px-5 py-3 border-t border-[#4a3623]/25 text-center">
        <p className="text-[9px] text-[#5d4037]/40 tracking-widest uppercase" style={{ fontFamily: "var(--font-serif)" }}>
          ✦ Dispatch #{event.id} · {event.sources?.length || 0} Sources ✦
        </p>
      </div>
    </div>
  );
}
