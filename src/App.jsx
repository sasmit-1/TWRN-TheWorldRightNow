import { useState, useCallback, useRef, useMemo } from "react";
import MedievalGlobe from "./components/MedievalGlobe";
import Sidebar from "./components/Sidebar";
import NarrativePanel from "./components/NarrativePanel";
import SearchPanel from "./components/SearchPanel";
import WorldYesterday from "./components/WorldYesterday";
import { StaggeredMenu } from "./components/StaggeredMenu";
import { newsTopics, getAllMarkers } from "./data/mockData";
import { Globe as GlobeIcon, Search, Clock, Compass } from "lucide-react";

export default function App() {
  const [activeTopic, setActiveTopic] = useState(null);
  const [focusPoint, setFocusPoint] = useState(null);
  const [showSearch, setShowSearch] = useState(false);
  const [showYesterday, setShowYesterday] = useState(false);
  const globeRef = useRef();

  // Flatten all perspectives into globe markers
  const allMarkers = useMemo(() => getAllMarkers(newsTopics), []);

  // Select topic — toggle behavior
  const handleSelectTopic = useCallback(
    (topic) => {
      if (activeTopic?.id === topic.id) {
        setActiveTopic(null);
      } else {
        setActiveTopic(topic);
        // Fly to first perspective
        if (topic.perspectives[0]) {
          setFocusPoint({
            lat: topic.perspectives[0].lat,
            lng: topic.perspectives[0].lng,
          });
        }
      }
    },
    [activeTopic]
  );

  // Fly to a specific country from NarrativePanel
  const handleFlyTo = useCallback((lat, lng) => {
    setFocusPoint({ lat, lng });
  }, []);

  // Globe marker click — find which topic this perspective belongs to
  const handleMarkerClick = useCallback(
    (marker) => {
      const topic = newsTopics.find((t) => t.id === marker.topicId);
      if (topic) {
        if (activeTopic?.id === topic.id) {
          setActiveTopic(null);
        } else {
          setActiveTopic(topic);
        }
      }
    },
    [activeTopic]
  );

  const handleClosePanel = useCallback(() => setActiveTopic(null), []);

  // Menu items
  const menuItems = [
    {
      label: "Search News",
      onClick: () => setShowSearch(true),
    },
    {
      label: "World Yesterday",
      onClick: () => setShowYesterday(true),
    },
  ];

  const socialItems = [
    { icon: "GitHub", link: "#" },
    { icon: "Twitter", link: "#" },
  ];

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#120c08]">
      {/* ─── 3D Globe ─── */}
      <MedievalGlobe
        ref={globeRef}
        newsEvents={allMarkers}
        focusPoint={focusPoint}
        onMarkerClick={handleMarkerClick}
      />

      {/* ─── Vignette ─── */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(18,12,8,0.6) 100%)",
        }}
      />

      {/* ─── Sidebar ─── */}
      <Sidebar
        topics={newsTopics}
        activeTopicId={activeTopic?.id || null}
        onSelectTopic={handleSelectTopic}
      />

      {/* ─── Narrative Panel ─── */}
      <NarrativePanel
        topic={activeTopic}
        onClose={handleClosePanel}
        onFlyTo={handleFlyTo}
      />

      {/* ─── Search Overlay ─── */}
      {showSearch && (
        <SearchPanel
          topics={newsTopics}
          onClose={() => setShowSearch(false)}
          onSelectTopic={(topic) => {
            setActiveTopic(topic);
            if (topic.perspectives[0]) {
              setFocusPoint({ lat: topic.perspectives[0].lat, lng: topic.perspectives[0].lng });
            }
          }}
        />
      )}

      {/* ─── World Yesterday Overlay ─── */}
      {showYesterday && (
        <WorldYesterday
          topics={newsTopics}
          onClose={() => setShowYesterday(false)}
          onSelectTopic={(topic) => {
            setActiveTopic(topic);
            if (topic.perspectives[0]) {
              setFocusPoint({ lat: topic.perspectives[0].lat, lng: topic.perspectives[0].lng });
            }
          }}
        />
      )}

      {/* ─── Top Bar ─── */}
      <header
        className="
          ink-fade-in absolute top-4 z-30
          flex items-center gap-3 px-6 py-2.5
          bg-[#1e140f]/80 backdrop-blur-sm
          border border-[#4a3623]/60 rounded-sm
          shadow-[0_4px_20px_rgba(0,0,0,0.4)]
        "
        style={{ left: "50%", transform: "translateX(-50%)" }}
      >
        <GlobeIcon size={18} className="text-[#c9a84c] globe-spin" strokeWidth={1.5} />
        <h1
          className="text-sm tracking-[0.2em] text-[#f4ecd8] uppercase"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          TWRN
        </h1>
        <div className="w-px h-4 bg-[#4a3623]/40" />
        <span
          className="text-[10px] text-[#c9a84c]/70 tracking-widest"
          style={{ fontFamily: "var(--font-body)" }}
        >
          The World Right Now
        </span>
      </header>

      {/* ─── Menu (top right) ─── */}
      <div className="absolute top-4 right-4 z-30">
        <StaggeredMenu
          items={menuItems}
          socialItem={socialItems}
          colors={["#4a3623", "#c9a84c"]}
          position="right"
        />
      </div>

      {/* ─── Quick action buttons ─── */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        <button
          onClick={() => setShowSearch(true)}
          className="
            flex items-center gap-2 px-4 py-2
            bg-[#1e140f]/70 border border-[#4a3623]/40 rounded-sm
            text-[10px] text-[#c9a84c]/60 uppercase tracking-widest
            hover:bg-[#1e140f]/90 hover:border-[#c9a84c]/40 hover:text-[#c9a84c]
            transition-all duration-300 cursor-pointer
          "
          style={{ fontFamily: "var(--font-serif)" }}
        >
          <Search size={12} />
          Fact Check
        </button>
        <button
          onClick={() => setShowYesterday(true)}
          className="
            flex items-center gap-2 px-4 py-2
            bg-[#1e140f]/70 border border-[#4a3623]/40 rounded-sm
            text-[10px] text-[#c9a84c]/60 uppercase tracking-widest
            hover:bg-[#1e140f]/90 hover:border-[#c9a84c]/40 hover:text-[#c9a84c]
            transition-all duration-300 cursor-pointer
          "
          style={{ fontFamily: "var(--font-serif)" }}
        >
          <Clock size={12} />
          World Yesterday
        </button>
      </div>

      {/* ─── Bottom decoration ─── */}
      <div
        className="
          absolute bottom-4 right-4 z-20
          px-4 py-2
          bg-[#1e140f]/60 border border-[#4a3623]/40 rounded-sm
        "
      >
        <p
          className="text-[10px] text-[#c9a84c]/50 tracking-widest uppercase italic"
          style={{ fontFamily: "var(--font-body)" }}
        >
          "Here be truths, not dragons"
        </p>
      </div>
    </div>
  );
}
