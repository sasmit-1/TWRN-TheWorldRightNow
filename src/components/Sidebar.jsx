import { useState, useEffect, useRef, useMemo } from "react";
import { gsap } from "gsap";
import {
  Scroll,
  AlertTriangle,
  MapPin,
  Search,
  X,
  Globe,
  TrendingUp,
} from "lucide-react";

export default function Sidebar({ topics, activeTopicId, onSelectTopic }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const listRef = useRef(null);
  const searchInputRef = useRef(null);
  const searchBarRef = useRef(null);

  // Stagger animate cards
  useEffect(() => {
    if (!listRef.current) return;
    const items = listRef.current.querySelectorAll(".sidebar-card");
    gsap.fromTo(
      items,
      { y: 15, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, ease: "power3.out", stagger: 0.04, delay: 0.15 }
    );
  }, [searchQuery]);

  // Search bar focus glow
  useEffect(() => {
    if (!searchBarRef.current) return;
    if (isSearchFocused) {
      gsap.to(searchBarRef.current, {
        borderColor: "rgba(201,168,76,0.6)",
        boxShadow: "0 0 15px rgba(201,168,76,0.12), inset 0 0 10px rgba(201,168,76,0.04)",
        duration: 0.3,
        ease: "power2.out",
      });
    } else {
      gsap.to(searchBarRef.current, {
        borderColor: "rgba(74,54,35,0.3)",
        boxShadow: "none",
        duration: 0.25,
        ease: "power2.out",
      });
    }
  }, [isSearchFocused]);

  // Filter topics
  const filteredTopics = useMemo(() => {
    const sorted = [...topics].sort((a, b) => b.divergenceScore - a.divergenceScore);
    if (!searchQuery.trim()) return sorted;
    const q = searchQuery.toLowerCase().trim();
    return sorted.filter(
      (t) =>
        t.topic.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.perspectives.some((p) => p.country.toLowerCase().includes(q))
    );
  }, [topics, searchQuery]);

  const clearSearch = () => {
    setSearchQuery("");
    searchInputRef.current?.focus();
  };

  const getDivergenceColor = (score) =>
    score >= 80 ? "text-[#a52a2a]" : score >= 60 ? "text-[#c9a84c]" : "text-[#5d7a3e]";

  const getDivergenceBg = (score) =>
    score >= 80
      ? "linear-gradient(90deg, #c9a84c, #8b0000)"
      : score >= 60
      ? "linear-gradient(90deg, #5d7a3e, #c9a84c)"
      : "linear-gradient(90deg, #5d7a3e, #5a8fba)";

  return (
    <aside
      className="
        ink-fade-in absolute top-4 left-4 bottom-4 z-20
        w-[340px] flex flex-col
        bg-[#f4ecd8]/90 backdrop-blur-sm
        border-2 border-[#4a3623]/60 rounded-sm
        shadow-[4px_4px_20px_rgba(0,0,0,0.5)]
        overflow-hidden
      "
      style={{
        backgroundImage: `
          radial-gradient(ellipse at 20% 0%, rgba(201,168,76,0.08) 0%, transparent 60%),
          radial-gradient(ellipse at 80% 100%, rgba(62,39,35,0.06) 0%, transparent 50%)
        `,
      }}
    >
      {/* ─── Header ─── */}
      <div className="px-4 pt-3.5 pb-2 border-b-2 border-[#4a3623]/35">
        <div className="flex items-center gap-2 mb-1">
          <Scroll size={15} className="text-[#8b0000]" strokeWidth={2} />
          <h1
            className="text-[13px] tracking-wider text-[#3e2723] uppercase"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            World Narratives
          </h1>
        </div>
        <div className="flex items-center gap-1.5">
          <TrendingUp size={9} className="text-[#c9a84c]" />
          <p className="text-[9px] text-[#5d4037]/60 italic" style={{ fontFamily: "var(--font-body)" }}>
            {searchQuery
              ? `Searching "${searchQuery}"`
              : "How is the same story told across the world?"}
          </p>
        </div>
      </div>

      {/* ─── Search Bar ─── */}
      <div className="px-3 py-2">
        <div
          ref={searchBarRef}
          className="flex items-center gap-2 px-3 py-2 bg-[#f4ecd8]/60 border border-[#4a3623]/30 rounded-sm transition-all duration-300"
        >
          <Search
            size={14}
            className={`flex-shrink-0 transition-colors duration-300 ${
              isSearchFocused ? "text-[#c9a84c]" : "text-[#5d4037]/40"
            }`}
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            placeholder="Search topic or country..."
            className="flex-1 bg-transparent border-none outline-none text-[12px] text-[#3e2723] placeholder-[#5d4037]/35"
            style={{ fontFamily: "var(--font-body)" }}
          />
          {searchQuery && (
            <button onClick={clearSearch} className="flex-shrink-0 p-0.5 rounded-full hover:bg-[#4a3623]/10 transition-colors cursor-pointer">
              <X size={12} className="text-[#5d4037]/50" />
            </button>
          )}
        </div>
      </div>

      {/* ─── Topic List ─── */}
      <div ref={listRef} className="flex-1 overflow-y-auto px-2.5 pb-2 space-y-1.5">
        {filteredTopics.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <Globe size={28} className="text-[#5d4037]/20 mb-2" />
            <p className="text-xs text-[#5d4037]/40" style={{ fontFamily: "var(--font-body)" }}>
              No narratives found for "{searchQuery}"
            </p>
          </div>
        ) : (
          filteredTopics.map((topic) => {
            const isActive = activeTopicId === topic.id;
            return (
              <button
                key={topic.id}
                onClick={() => onSelectTopic(topic)}
                className={`
                  sidebar-card parchment-card w-full text-left px-3 py-2.5 rounded-sm border
                  transition-all duration-300 cursor-pointer
                  ${
                    isActive
                      ? "bg-[#d4b896]/50 border-[#8b0000]/40 shadow-[inset_0_0_15px_rgba(139,0,0,0.08)]"
                      : "bg-[#f4ecd8]/30 border-[#4a3623]/15 hover:bg-[#ecdcc4]/50 hover:border-[#c9a84c]/30"
                  }
                `}
              >
                {/* Category + Divergence */}
                <div className="flex items-center justify-between mb-1">
                  <span
                    className="text-[8px] uppercase tracking-widest px-1.5 py-0.5 rounded-sm border border-[#c9a84c]/30 text-[#c9a84c]/80"
                  >
                    {topic.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <AlertTriangle size={9} className={getDivergenceColor(topic.divergenceScore)} />
                    <span className={`text-[10px] font-bold ${getDivergenceColor(topic.divergenceScore)}`}>
                      {topic.divergenceScore}%
                    </span>
                  </div>
                </div>

                {/* Topic headline */}
                <h3
                  className={`text-[12px] leading-snug mb-1.5 ${
                    isActive ? "text-[#5a0000]" : "text-[#3e2723]"
                  }`}
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {topic.topic}
                </h3>

                {/* Divergence bar */}
                <div className="h-1 rounded-full bg-[#4a3623]/15 overflow-hidden mb-1.5">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${topic.divergenceScore}%`,
                      background: getDivergenceBg(topic.divergenceScore),
                    }}
                  />
                </div>

                {/* Country perspectives pills */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {topic.perspectives.map((p) => (
                    <span key={p.country} className="inline-flex items-center gap-0.5 text-[8px] text-[#5d4037]/50">
                      <MapPin size={7} className="text-[#8b0000]" />
                      {p.country}
                    </span>
                  ))}
                </div>
              </button>
            );
          })
        )}
      </div>

      {/* ─── Footer ─── */}
      <div className="px-4 py-2 border-t border-[#4a3623]/25 text-center">
        <p className="text-[9px] text-[#5d4037]/40 tracking-widest uppercase" style={{ fontFamily: "var(--font-serif)" }}>
          ✦ {filteredTopics.length} of {topics.length} Narratives ✦
        </p>
      </div>
    </aside>
  );
}
