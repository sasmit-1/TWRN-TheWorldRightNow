import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Clock, X, AlertTriangle, MapPin, ArrowRight } from "lucide-react";
import { getYesterdayTopics } from "../data/mockData";

export default function WorldYesterday({ topics, onClose, onSelectTopic }) {
  const panelRef = useRef(null);
  const itemsRef = useRef(null);

  const yesterday = getYesterdayTopics(topics);

  useEffect(() => {
    if (!panelRef.current) return;
    gsap.fromTo(panelRef.current, { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" });
  }, []);

  useEffect(() => {
    if (!itemsRef.current) return;
    const items = itemsRef.current.querySelectorAll(".wy-card");
    gsap.fromTo(items, { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out", stagger: 0.08, delay: 0.2 });
  }, []);

  const handleClose = () => {
    if (!panelRef.current) return onClose();
    gsap.to(panelRef.current, { y: -20, opacity: 0, duration: 0.25, ease: "power2.in", onComplete: onClose });
  };

  return (
    <div className="absolute inset-0 z-50 flex items-start justify-center pt-16" onClick={handleClose}>
      <div
        ref={panelRef}
        className="w-[550px] max-h-[75vh] flex flex-col rounded-sm overflow-hidden"
        style={{
          background: "linear-gradient(180deg, rgba(30,20,15,0.98), rgba(18,12,8,0.99))",
          border: "2px solid rgba(74,54,35,0.6)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ─── Header ─── */}
        <div className="px-5 pt-4 pb-3 border-b border-[#4a3623]/40 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Clock size={16} className="text-[#c9a84c]" />
            <div>
              <h2 className="text-[14px] uppercase tracking-widest text-[#f4ecd8]" style={{ fontFamily: "var(--font-serif)" }}>
                World Yesterday
              </h2>
              <p className="text-[9px] text-[#f4ecd8]/35 italic" style={{ fontFamily: "var(--font-body)" }}>
                Major dispatches from the previous day
              </p>
            </div>
          </div>
          <button onClick={handleClose} className="p-1.5 rounded-sm hover:bg-[#f4ecd8]/10 transition-colors cursor-pointer">
            <X size={16} className="text-[#f4ecd8]/50" />
          </button>
        </div>

        {/* ─── Timeline ─── */}
        <div ref={itemsRef} className="flex-1 overflow-y-auto px-5 py-4">
          {yesterday.length === 0 ? (
            <div className="text-center py-12">
              <Clock size={32} className="text-[#f4ecd8]/15 mx-auto mb-3" />
              <p className="text-sm text-[#f4ecd8]/25" style={{ fontFamily: "var(--font-body)" }}>
                No dispatches from yesterday yet
              </p>
            </div>
          ) : (
            <div className="relative pl-6">
              {/* Timeline line */}
              <div className="absolute left-2 top-0 bottom-0 w-px bg-[#4a3623]/40" />

              {yesterday.map((topic, i) => {
                const divergeColor =
                  topic.divergenceScore >= 80 ? "text-[#a52a2a]" :
                  topic.divergenceScore >= 60 ? "text-[#c9a84c]" :
                  "text-[#5d7a3e]";
                return (
                  <div key={topic.id} className="wy-card relative mb-4 last:mb-0">
                    {/* Timeline dot */}
                    <div className="absolute -left-6 top-3 w-3 h-3 rounded-full bg-[#c9a84c] border-2 border-[#1e140f]" />

                    <button
                      onClick={() => { onSelectTopic(topic); handleClose(); }}
                      className="w-full text-left px-4 py-3.5 rounded-sm border border-[#4a3623]/30 bg-[#1e140f]/50
                        hover:bg-[#f4ecd8]/5 hover:border-[#c9a84c]/30 transition-all duration-200 cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[9px] uppercase tracking-widest px-1.5 py-0.5 rounded-sm border border-[#c9a84c]/25 text-[#c9a84c]/70">
                          {topic.category}
                        </span>
                        <div className="flex items-center gap-1">
                          <AlertTriangle size={9} className={divergeColor} />
                          <span className={`text-[10px] font-bold ${divergeColor}`}>
                            {topic.divergenceScore}% divergence
                          </span>
                        </div>
                      </div>

                      <h3 className="text-[13px] text-[#f4ecd8]/85 leading-snug mb-2" style={{ fontFamily: "var(--font-serif)" }}>
                        {topic.topic}
                      </h3>

                      <p className="text-[10px] text-[#f4ecd8]/35 leading-relaxed mb-2" style={{ fontFamily: "var(--font-body)" }}>
                        {topic.biasSummary.slice(0, 120)}...
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {topic.perspectives.map((p) => (
                            <span key={p.country} className="flex items-center gap-0.5 text-[8px] text-[#f4ecd8]/30">
                              <MapPin size={7} className="text-[#8b0000]" />
                              {p.country}
                            </span>
                          ))}
                        </div>
                        <ArrowRight size={10} className="text-[#c9a84c]/30" />
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-2.5 border-t border-[#4a3623]/30 text-center">
          <p className="text-[8px] text-[#f4ecd8]/20 tracking-widest uppercase" style={{ fontFamily: "var(--font-serif)" }}>
            ✦ {yesterday.length} dispatches from yesterday ✦
          </p>
        </div>
      </div>
    </div>
  );
}
