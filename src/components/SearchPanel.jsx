import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Search, X, AlertTriangle, MapPin, ArrowRight, Scroll } from "lucide-react";

export default function SearchPanel({ topics, onClose, onSelectTopic }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);

  // Animate in
  useEffect(() => {
    if (!panelRef.current) return;
    gsap.fromTo(
      panelRef.current,
      { y: -30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
    );
    setTimeout(() => inputRef.current?.focus(), 300);
  }, []);

  // Search logic
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const q = query.toLowerCase();
    const matched = topics.filter(
      (t) =>
        t.topic.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.biasSummary.toLowerCase().includes(q) ||
        t.perspectives.some(
          (p) =>
            p.country.toLowerCase().includes(q) ||
            p.headline.toLowerCase().includes(q) ||
            p.summary.toLowerCase().includes(q)
        )
    );
    setResults(matched);
  }, [query, topics]);

  // Animate results
  useEffect(() => {
    if (!resultsRef.current) return;
    const items = resultsRef.current.querySelectorAll(".search-result");
    gsap.fromTo(
      items,
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: "power2.out", stagger: 0.05 }
    );
  }, [results]);

  const handleClose = () => {
    if (!panelRef.current) return onClose();
    gsap.to(panelRef.current, { y: -20, opacity: 0, duration: 0.25, ease: "power2.in", onComplete: onClose });
  };

  return (
    <div className="absolute inset-0 z-50 flex items-start justify-center pt-20" onClick={handleClose}>
      <div
        ref={panelRef}
        className="w-[600px] max-h-[70vh] flex flex-col rounded-sm overflow-hidden"
        style={{
          background: "linear-gradient(180deg, rgba(30,20,15,0.98), rgba(18,12,8,0.99))",
          border: "2px solid rgba(74,54,35,0.6)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ─── Header ─── */}
        <div className="px-5 pt-4 pb-3 border-b border-[#4a3623]/40">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Scroll size={14} className="text-[#c9a84c]" />
              <h2 className="text-[13px] uppercase tracking-widest text-[#f4ecd8]" style={{ fontFamily: "var(--font-serif)" }}>
                Search the Archives
              </h2>
            </div>
            <button onClick={handleClose} className="p-1 rounded-sm hover:bg-[#f4ecd8]/10 transition-colors cursor-pointer">
              <X size={14} className="text-[#f4ecd8]/50" />
            </button>
          </div>

          {/* Search input */}
          <div className="flex items-center gap-3 px-4 py-3 bg-[#f4ecd8]/5 border border-[#4a3623]/40 rounded-sm">
            <Search size={16} className="text-[#c9a84c]/60 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Paste a headline or search any topic to fact-check..."
              className="flex-1 bg-transparent border-none outline-none text-[14px] text-[#f4ecd8] placeholder-[#f4ecd8]/25"
              style={{ fontFamily: "var(--font-body)" }}
            />
            {query && (
              <button onClick={() => setQuery("")} className="p-0.5 rounded-full hover:bg-[#f4ecd8]/10 cursor-pointer">
                <X size={12} className="text-[#f4ecd8]/40" />
              </button>
            )}
          </div>
        </div>

        {/* ─── Results ─── */}
        <div ref={resultsRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
          {query && results.length === 0 ? (
            <div className="text-center py-8">
              <Search size={28} className="text-[#f4ecd8]/15 mx-auto mb-2" />
              <p className="text-xs text-[#f4ecd8]/30" style={{ fontFamily: "var(--font-body)" }}>
                No matching dispatches found. When backend is connected, this will search live news sources.
              </p>
            </div>
          ) : !query ? (
            <div className="text-center py-8">
              <p className="text-xs text-[#f4ecd8]/25 italic" style={{ fontFamily: "var(--font-body)" }}>
                Type a headline you've heard to see how different countries report it
              </p>
            </div>
          ) : (
            results.map((topic) => {
              const divergeColor =
                topic.divergenceScore >= 80 ? "text-[#a52a2a]" :
                topic.divergenceScore >= 60 ? "text-[#c9a84c]" :
                "text-[#5d7a3e]";
              return (
                <button
                  key={topic.id}
                  onClick={() => { onSelectTopic(topic); handleClose(); }}
                  className="search-result w-full text-left px-4 py-3 rounded-sm border border-[#4a3623]/25 bg-[#1e140f]/40
                    hover:bg-[#f4ecd8]/5 hover:border-[#c9a84c]/30 transition-all duration-200 cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] uppercase tracking-widest px-1.5 py-0.5 rounded-sm border border-[#c9a84c]/25 text-[#c9a84c]/70">
                      {topic.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <AlertTriangle size={9} className={divergeColor} />
                      <span className={`text-[10px] font-bold ${divergeColor}`}>
                        {topic.divergenceScore}%
                      </span>
                    </div>
                  </div>
                  <h3 className="text-[12px] text-[#f4ecd8]/80 leading-snug mb-1.5" style={{ fontFamily: "var(--font-serif)" }}>
                    {topic.topic}
                  </h3>
                  <div className="flex items-center gap-1.5">
                    {topic.perspectives.map((p) => (
                      <span key={p.country} className="flex items-center gap-0.5 text-[8px] text-[#f4ecd8]/30">
                        <MapPin size={7} className="text-[#8b0000]" />
                        {p.country}
                      </span>
                    ))}
                    <ArrowRight size={10} className="text-[#c9a84c]/30 ml-auto" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-2.5 border-t border-[#4a3623]/30 text-center">
          <p className="text-[8px] text-[#f4ecd8]/20 tracking-widest uppercase" style={{ fontFamily: "var(--font-serif)" }}>
            ✦ Backend fact-checking pipeline coming soon ✦
          </p>
        </div>
      </div>
    </div>
  );
}
