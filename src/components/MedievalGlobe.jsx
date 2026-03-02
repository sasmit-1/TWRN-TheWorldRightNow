import { useEffect, useRef, useState, useCallback, useImperativeHandle, forwardRef } from "react";
import Globe from "react-globe.gl";
import * as THREE from "three";

const GLOBE_CONFIG = {
  LAND_COLOR: "#e6cba8",
  LAND_BORDER: "#4a3623",
  ATMOSPHERE_COLOR: "#c9a84c",
  ATMOSPHERE_ALT: 0.15,
  MARKER_COLOR: "#8b0000",
  LABEL_COLOR: () => "rgba(244,236,216,0.85)",
};

const GEOJSON_URL =
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson";

const MedievalGlobe = forwardRef(function MedievalGlobe(
  { newsEvents, focusPoint, onMarkerClick },
  ref
) {
  const globeRef = useRef();
  const containerRef = useRef();
  const [countries, setCountries] = useState({ features: [] });
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // Expose globe methods to parent
  useImperativeHandle(ref, () => ({
    pointOfView: (...args) => globeRef.current?.pointOfView?.(...args),
  }));

  // Track container size
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Fetch GeoJSON
  useEffect(() => {
    fetch(GEOJSON_URL)
      .then((r) => r.json())
      .then(setCountries)
      .catch(console.error);
  }, []);

  // Configure scene
  const handleGlobeReady = useCallback(() => {
    const globe = globeRef.current;
    if (!globe) return;
    try {
      const scene = globe.scene();
      scene.background = null;

      scene.children.forEach((child) => {
        if (child.isDirectionalLight) {
          child.intensity = 0.6;
          child.color = new THREE.Color("#ffe8c0");
        }
        if (child.isAmbientLight) {
          child.intensity = 1.5;
          child.color = new THREE.Color("#ffe0b2");
        }
      });

      globe.pointOfView({ lat: 20, lng: 10, altitude: 2.2 });
    } catch (err) {
      console.warn("Globe setup:", err);
    }
  }, []);

  // Fly to focused point
  useEffect(() => {
    if (!globeRef.current || !focusPoint) return;
    globeRef.current.pointOfView(
      { lat: focusPoint.lat, lng: focusPoint.lng, altitude: 1.5 },
      1000
    );
  }, [focusPoint]);

  // Polygon accessors
  const polyCapColor = useCallback(() => GLOBE_CONFIG.LAND_COLOR, []);
  const polySideColor = useCallback(() => "#3e2a1a", []);
  const polyStroke = useCallback(() => GLOBE_CONFIG.LAND_BORDER, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full"
      style={{
        background: `
          repeating-linear-gradient(0deg, transparent, transparent 79px, rgba(201,168,76,0.04) 80px),
          repeating-linear-gradient(90deg, transparent, transparent 79px, rgba(201,168,76,0.04) 80px),
          repeating-linear-gradient(45deg, transparent, transparent 109px, rgba(201,168,76,0.025) 110px),
          repeating-linear-gradient(-45deg, transparent, transparent 109px, rgba(201,168,76,0.025) 110px),
          radial-gradient(ellipse at 50% 48%, rgba(62,39,35,0.15) 0%, rgba(42,31,23,0.6) 35%, rgba(30,20,15,0.88) 60%, #120c08 100%)
        `,
        backgroundColor: "#120c08",
      }}
    >
      {dimensions.width > 0 && (
        <Globe
          ref={globeRef}
          width={dimensions.width}
          height={dimensions.height}
          onGlobeReady={handleGlobeReady}
          backgroundColor="rgba(0,0,0,0)"
          // Atmosphere
          showAtmosphere={true}
          atmosphereColor={GLOBE_CONFIG.ATMOSPHERE_COLOR}
          atmosphereAltitude={GLOBE_CONFIG.ATMOSPHERE_ALT}
          // Country polygons
          polygonsData={countries.features}
          polygonCapColor={polyCapColor}
          polygonSideColor={polySideColor}
          polygonStrokeColor={polyStroke}
          polygonAltitude={0.008}
          // ─── Normal crimson point markers ───
          pointsData={newsEvents}
          pointLat="lat"
          pointLng="lng"
          pointColor={() => GLOBE_CONFIG.MARKER_COLOR}
          pointRadius={0.45}
          pointAltitude={0.02}
          pointsMerge={false}
          onPointClick={onMarkerClick}
          // Labels
          labelsData={newsEvents}
          labelLat="lat"
          labelLng="lng"
          labelText="country"
          labelSize={1.0}
          labelDotRadius={0}
          labelColor={GLOBE_CONFIG.LABEL_COLOR}
          labelAltitude={0.025}
          labelResolution={2}
          // Interaction
          animateIn={true}
          enablePointerInteraction={true}
        />
      )}
    </div>
  );
});

export default MedievalGlobe;
