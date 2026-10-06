import React, { useState, useEffect } from 'react';
import { 
  Map, 
  AdvancedMarker, 
  Pin,
  useMap 
} from '@vis.gl/react-google-maps';
import { 
  MapPin, 
  Layers, 
  ExternalLink, 
  Compass, 
  Copy, 
  Check, 
  Maximize2,
  Navigation
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedCityName } from '../constants/indianPlaces';

// Subcomponent to animate and re-center the Google Map when coordinates change
const MapCameraUpdater = ({ lat, lon }) => {
  const map = useMap();

  useEffect(() => {
    if (map && lat !== null && lon !== null) {
      const nLat = Number(lat);
      const nLon = Number(lon);
      if (!isNaN(nLat) && !isNaN(nLon) && isFinite(nLat) && isFinite(nLon)) {
        try {
          map.panTo({ lat: nLat, lng: nLon });
          const curZoom = typeof map.getZoom === 'function' ? map.getZoom() : null;
          if (typeof curZoom === 'number' && curZoom < 12) {
            map.setZoom(12);
          }
        } catch (e) {}
      }
    }
  }, [map, lat, lon]);

  return null;
};

// Inner Error Boundary to shield Google Maps WebGL / AdvancedMarker synchronization from breaking the dashboard
class MapInnerErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err) {
    console.warn("Google Map WebGL/Marker render fallback engaged:", err);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.lat !== this.props.lat || prevProps.lon !== this.props.lon) {
      if (this.state.hasError) {
        this.setState({ hasError: false });
      }
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const GoogleWeatherMap = ({ 
  lat = 22.5726, 
  lon = 88.3639, 
  cityName = 'Kolkata', 
  temperature = 28,
  condition = 'Clear',
  onLocationSelect,
  apiKeyPresent = false
}) => {
  const { language } = useLanguage();
  const rawCityStr = (typeof cityName === 'string' && cityName && cityName !== '[object Object]') ? cityName : 'Kolkata';
  const displayCityName = getLocalizedCityName(rawCityStr, language) || rawCityStr;
  
  const isValidCoord = (n, min, max) => n !== null && n !== undefined && n !== '' && !isNaN(Number(n)) && isFinite(Number(n)) && Number(n) >= min && Number(n) <= max;
  const safeLat = isValidCoord(lat, -90, 90) ? Number(lat) : 22.5726;
  const safeLon = isValidCoord(lon, -180, 180) ? Number(lon) : 88.3639;

  const [mapType, setMapType] = useState('roadmap'); // 'roadmap' | 'hybrid'
  const [copied, setCopied] = useState(false);
  const [keyModalOpen, setKeyModalOpen] = useState(false);

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${safeLat},${safeLon}`;

  const handleCopyCoords = () => {
    try {
      navigator.clipboard.writeText(`${safeLat.toFixed(4)}, ${safeLon.toFixed(4)}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {}
  };

  const handleMapClick = (e) => {
    if (!e || !e.detail || !e.detail.latLng) return;
    const clickedLat = e.detail.latLng.lat;
    const clickedLng = e.detail.latLng.lng;
    if (onLocationSelect && typeof clickedLat === 'number' && typeof clickedLng === 'number' && !isNaN(clickedLat) && !isNaN(clickedLng)) {
      onLocationSelect({
        name: `Farm Spot (${clickedLat.toFixed(2)}°, ${clickedLng.toFixed(2)}°)`,
        lat: clickedLat,
        lon: clickedLng
      });
    }
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-sky-300 shadow-md overflow-hidden flex flex-col">
      {/* Top Map Header & Controls Bar */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-sky-900 via-sky-850 to-teal-950 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b-2 border-sky-600">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-sky-500/20 rounded-xl border border-sky-400/40 text-amber-300">
            <Navigation size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base sm:text-lg font-black text-white">
                Google Map • Agro-Station View
              </h3>
              <span className="bg-sky-700/80 text-[10px] font-black uppercase tracking-wider text-sky-200 px-2 py-0.5 rounded-full border border-sky-500/40">
                Satellite Sync
              </span>
            </div>
            <p className="text-xs text-sky-200 font-medium">
              Click anywhere on the map to pinpoint weather for that farm field.
            </p>
          </div>
        </div>

        {/* Right Action Controls: Map Type, Coordinates, External Link */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          
          {/* Coordinates Badge */}
          <button
            type="button"
            onClick={handleCopyCoords}
            translate="no"
            className="notranslate bg-sky-950/80 hover:bg-sky-900 text-sky-200 text-xs font-mono font-bold px-3 py-1.5 rounded-xl border border-sky-500/40 flex items-center gap-1.5 transition-all"
            title="Click to copy exact Lat/Lon"
          >
            <Compass size={13} className="text-amber-300" />
            <span>{safeLat.toFixed(4)}°N, {safeLon.toFixed(4)}°E</span>
            {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} className="opacity-70" />}
          </button>

          {/* Toggle Roadmap / Hybrid (Satellite) */}
          <button
            type="button"
            onClick={() => setMapType(prev => prev === 'roadmap' ? 'hybrid' : 'roadmap')}
            className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all flex items-center gap-1.5 ${
              mapType === 'hybrid'
                ? 'bg-amber-400 text-amber-950 border-amber-300 font-black shadow-xs'
                : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
            }`}
          >
            <Layers size={13} />
            <span>{mapType === 'hybrid' ? '🛰️ Satellite Active' : '🗺️ Roadmap'}</span>
          </button>

          {/* Open in Google Maps */}
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl border border-sky-400 flex items-center gap-1.5 transition-all shadow-xs"
          >
            <span>Google Maps</span>
            <ExternalLink size={12} />
          </a>

        </div>
      </div>

      {/* Map View Area (Explicit Height: 380px to prevent CF2 Map Height Collapse) */}
      <div className="relative w-full h-[380px] bg-slate-100">
        <MapInnerErrorBoundary 
          lat={safeLat} 
          lon={safeLon} 
          fallback={
            <div className="w-full h-full relative">
              <iframe
                title="Google Map Live Farm Station"
                src={`https://maps.google.com/maps?q=${safeLat},${safeLon}&t=${mapType === 'hybrid' ? 'k' : 'm'}&z=11&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                className="w-full h-full"
              />
              <div translate="no" className="notranslate absolute bottom-3 left-3 right-3 sm:right-auto bg-white/95 backdrop-blur-md border border-sky-300 rounded-xl p-2.5 text-xs text-sky-950 font-bold shadow-lg flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Google Map Live • {displayCityName} ({temperature}°C, {condition})</span>
                </div>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold text-sky-700 hover:text-sky-900 underline flex items-center gap-1"
                >
                  Expand <ExternalLink size={11} />
                </a>
              </div>
            </div>
          }
        >
          {apiKeyPresent ? (
            // Full WebGL Google Maps Platform with AdvancedMarkerElement
            <Map
              mapId="DEMO_MAP_ID"
              defaultCenter={{ lat: safeLat, lng: safeLon }}
              center={{ lat: safeLat, lng: safeLon }}
              defaultZoom={11}
              mapTypeId={mapType}
              onClick={handleMapClick}
              style={{ width: '100%', height: '100%' }}
              internalUsageAttributionIds={["gmp_git_agentskills_v1"]}
              gestureHandling="greedy"
              disableDefaultUI={false}
            >
              <MapCameraUpdater lat={safeLat} lon={safeLon} />

              {/* AdvancedMarker Element at Selected Location without crashing dynamic key */}
              <AdvancedMarker 
                position={{ lat: safeLat, lng: safeLon }}
                title={`${displayCityName} (${temperature}°C)`}
              >
                {/* Custom High-Visibility Pin for Farmers */}
                <div translate="no" className="notranslate relative flex flex-col items-center group cursor-pointer animate-in zoom-in-75 duration-300">
                  <div className="bg-sky-900 text-white text-xs font-black px-2.5 py-1 rounded-xl shadow-xl border-2 border-amber-300 flex items-center gap-1.5 whitespace-nowrap mb-1">
                    <span>📍 {displayCityName}</span>
                    <span className="bg-amber-400 text-amber-950 px-1 rounded font-black text-[11px]">
                      {temperature}°C
                    </span>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-rose-600 border-2 border-white shadow-lg flex items-center justify-center animate-pulse">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                  <div className="w-1 h-3 bg-rose-600 -mt-0.5 rounded-full" />
                </div>
              </AdvancedMarker>
            </Map>
          ) : (
            // High-Fidelity Google Maps Interactive Embed Fallback (Works with 0 configuration!)
            <div className="w-full h-full relative">
              <iframe
                title="Google Map Live Farm Station"
                src={`https://maps.google.com/maps?q=${safeLat},${safeLon}&t=${mapType === 'hybrid' ? 'k' : 'm'}&z=11&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                className="w-full h-full"
              />

              {/* Floating Info Pill overlay */}
              <div translate="no" className="notranslate absolute bottom-3 left-3 right-3 sm:right-auto bg-white/95 backdrop-blur-md border border-sky-300 rounded-xl p-2.5 text-xs text-sky-950 font-bold shadow-lg flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Google Map Live • {displayCityName} ({temperature}°C, {condition})</span>
                </div>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold text-sky-700 hover:text-sky-900 underline flex items-center gap-1"
                >
                  Expand <ExternalLink size={11} />
                </a>
              </div>
            </div>
          )}
        </MapInnerErrorBoundary>
      </div>

      {/* Bottom Bar: Instructions & Google Maps Platform Notice */}
      <div className="p-3 bg-sky-50/70 border-t border-sky-200 flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-600 gap-2">
        <div translate="no" className="notranslate flex items-center gap-2 font-medium">
          <span className="font-bold text-sky-900">📍 Station:</span>
          <span>{displayCityName}</span>
          <span className="text-slate-300">•</span>
          <span className="text-slate-500 font-mono">Coordinates: {safeLat.toFixed(4)}°N, {safeLon.toFixed(4)}°E</span>
        </div>

        <div className="flex items-center gap-3 text-[10px]">
          <span className="text-emerald-700 font-bold bg-emerald-100/80 px-2 py-0.5 rounded-md border border-emerald-300">
            ✓ Google Maps Grounded
          </span>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-700 font-bold hover:underline flex items-center gap-1"
          >
            View in Full Google Maps <ExternalLink size={10} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default GoogleWeatherMap;
