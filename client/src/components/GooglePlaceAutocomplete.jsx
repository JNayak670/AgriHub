// Source: Adapted with Google Maps Platform Code Assist
// client/src/components/GooglePlaceAutocomplete.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Search, MapPin, Loader2, X, Compass } from 'lucide-react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { searchPlacesFallback } from '../constants/indianPlaces';
import { useLanguage } from '../context/LanguageContext';
import { apiService } from '../services/apiService';

// Helper to safely extract string text from Google Maps FormattableText objects
const extractText = (val, fallback = '') => {
  if (val === null || val === undefined) return fallback;
  if (typeof val === 'string') return val !== '[object Object]' ? val : fallback;
  if (typeof val === 'number') return String(val);
  if (typeof val.text === 'string' && val.text) return val.text;
  if (typeof val.name === 'string' && val.name) return val.name;
  if (typeof val.displayName === 'string' && val.displayName) return val.displayName;
  if (typeof val.formattedAddress === 'string' && val.formattedAddress) return val.formattedAddress;
  if (typeof val.toString === 'function') {
    const s = val.toString();
    if (s && s !== '[object Object]') return s;
  }
  return fallback;
};

// Helper to strictly validate latitude/longitude coordinate bounds
const isValidCoordinate = (n, min, max) => typeof n === 'number' && !isNaN(n) && isFinite(n) && n >= min && n <= max;

const GooglePlaceAutocomplete = ({ onPlaceSelect, onQueryChange, onInvalidPlace, initialValue = '', disabled = false }) => {
  const { t, language } = useLanguage();
  const [query, setQuery] = useState(initialValue);
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [sessionToken, setSessionToken] = useState(null);

  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const debounceTimerRef = useRef(null);
  const activeLookupRef = useRef(0);

  // Load Google Maps 'places' library
  let placesLib = null;
  try {
    placesLib = useMapsLibrary('places');
  } catch (err) {
    placesLib = null;
  }

  // Initialize or reset Google Places Session Token
  useEffect(() => {
    if (placesLib && placesLib.AutocompleteSessionToken) {
      try {
        setSessionToken(new placesLib.AutocompleteSessionToken());
      } catch (e) {
        console.warn('Google Places SessionToken init:', e);
      }
    }
  }, [placesLib]);

  // Sync initial value when it changes externally (e.g. clicking Quick City pill)
  useEffect(() => {
    if (initialValue && initialValue !== query) {
      activeLookupRef.current++;
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
      setQuery(initialValue);
      setSuggestions([]);
      setIsOpen(false);
    }
  }, [initialValue]);

  // Handle outside clicks to close dropdown
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setSuggestions([]);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  // Core suggestion search logic — progressive 4-tier pipeline:
  // Tier 1: Google Maps Places API (New)
  // Tier 2: Google Maps AutocompleteService (Legacy)
  // Tier 3: High-speed Local Indian Agricultural Hubs GIS database
  // Tier 4: Server-side Geocoding & OpenWeather places fallback
  const searchPlaces = useCallback(async (inputText) => {
    const trimmed = (inputText || '').trim();
    if (!trimmed || trimmed.length < 2) {
      setSuggestions([]);
      setIsOpen(false);
      setLoading(false);
      return;
    }

    setLoading(true);

    // Strategy 1: Google Maps Places API (New)
    if (placesLib && placesLib.AutocompleteSuggestion) {
      try {
        const req = {
          input: trimmed,
          region: 'in', // Bias towards India
        };
        if (sessionToken) {
          req.sessionToken = sessionToken;
        }

        const response = await placesLib.AutocompleteSuggestion.fetchAutocompleteSuggestions(req);
        const rawSuggestions = response?.suggestions || [];

        if (rawSuggestions.length > 0) {
          const mapped = rawSuggestions.map((s) => {
            const pred = s.placePrediction;
            const main = extractText(pred?.mainText) || extractText(pred?.text) || trimmed;
            const secondary = extractText(pred?.secondaryText);
            return {
              id: pred?.placeId || Math.random().toString(),
              mainText: main,
              canonicalName: main,
              secondaryText: secondary,
              isGoogle: true,
              rawSuggestion: s,
              placeId: pred?.placeId
            };
          });
          setSuggestions(mapped);
          setIsOpen(true);
          setLoading(false);
          return;
        }
      } catch (apiErr) {
        console.warn('Google Places (New) suggestions error:', apiErr);
      }
    }

    // Strategy 2: Google Maps AutocompleteService (legacy fallback with Promise await)
    if (placesLib && placesLib.AutocompleteService) {
      try {
        const legacyResults = await new Promise((resolve) => {
          const timer = setTimeout(() => resolve([]), 1500);
          try {
            const service = new placesLib.AutocompleteService();
            service.getPlacePredictions(
              { input: trimmed, componentRestrictions: { country: 'in' } },
              (preds, status) => {
                clearTimeout(timer);
                if ((status === 'OK' || status === placesLib.PlacesServiceStatus?.OK) && preds && preds.length > 0) {
                  resolve(preds);
                } else {
                  resolve([]);
                }
              }
            );
          } catch (e) {
            clearTimeout(timer);
            resolve([]);
          }
        });

        if (legacyResults.length > 0) {
          const mapped = legacyResults.map((p) => {
            const main = p.structured_formatting?.main_text || p.description || trimmed;
            const secondary = p.structured_formatting?.secondary_text || '';
            return {
              id: p.place_id,
              mainText: main,
              canonicalName: main,
              secondaryText: secondary,
              isGoogle: true,
              placeId: p.place_id
            };
          });
          setSuggestions(mapped);
          setIsOpen(true);
          setLoading(false);
          return;
        }
      } catch (legacyErr) {
        console.warn('Legacy AutocompleteService failed:', legacyErr);
      }
    }

    // Strategy 3: Fast Local Indian Farming Districts & Hubs Database (Multilingual)
    const localMatches = searchPlacesFallback(trimmed, language).map(item => ({
      id: `local-${item.canonicalName || item.name}-${item.lat}`,
      mainText: item.displayName || item.name,
      canonicalName: item.canonicalName || item.name,
      secondaryText: `${item.state}, ${item.country} • ${item.region}`,
      lat: item.lat,
      lon: item.lon,
      isGoogle: false
    }));

    if (localMatches.length > 0) {
      setSuggestions(localMatches);
      setIsOpen(true);
      setLoading(false);
      return;
    }

    // Strategy 4: Online Backend Geocoding & Places Search Fallback
    try {
      const serverPlaces = await apiService.searchPlaces(trimmed);
      if (serverPlaces && serverPlaces.length > 0) {
        const serverMapped = serverPlaces.map((sp, idx) => ({
          id: `server-${sp.name}-${idx}`,
          mainText: sp.name,
          canonicalName: sp.name,
          secondaryText: `${sp.state}, ${sp.country}`,
          lat: sp.lat,
          lon: sp.lon,
          isGoogle: false
        }));
        setSuggestions(serverMapped);
        setIsOpen(true);
        setLoading(false);
        return;
      }
    } catch (e) {}

    setSuggestions([]);
    setIsOpen(false);
    setLoading(false);
  }, [placesLib, sessionToken, language]);

  // Handle user typing: debounce the search and display suggestions
  const handleInputChange = (e) => {
    // Invalidate any in-flight direct lookup when the query changes
    activeLookupRef.current++;
    const val = e.target.value;
    setQuery(val);
    setSelectedIndex(-1);
    if (onQueryChange) onQueryChange(val);

    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

    if (!val || val.trim().length < 2) {
      setSuggestions([]);
      setIsOpen(false);
      setLoading(false);
      return;
    }

    debounceTimerRef.current = setTimeout(() => {
      searchPlaces(val);
    }, 250);
  };

  // Direct Geocoding for ANY village, town, or district in India / Worldwide
  const resolveDirectLocation = async (text) => {
    const trimmed = (text || '').trim();
    if (!trimmed) return;
    const lookupId = ++activeLookupRef.current;
    setLoading(true);

    // 1. Check Google Maps Geocoder (pinpoints any village, road, or farm in India)
    if (window.google?.maps?.Geocoder) {
      try {
        const geocoder = new window.google.maps.Geocoder();
        const geoResult = await new Promise((resolve) => {
          geocoder.geocode({ address: trimmed, region: 'in' }, (results, status) => {
            if (status === 'OK' && results && results[0]) {
              resolve(results[0]);
            } else {
              resolve(null);
            }
          });
        });

        // Invalidate direct lookup if query changed or newer lookup started
        if (lookupId !== activeLookupRef.current) return;

        if (geoResult && geoResult.geometry?.location) {
          const rawLat = geoResult.geometry.location.lat;
          const rawLng = geoResult.geometry.location.lng;
          const lat = typeof rawLat === 'function' ? rawLat.call(geoResult.geometry.location) : Number(rawLat);
          const lon = typeof rawLng === 'function' ? rawLng.call(geoResult.geometry.location) : Number(rawLng);

          // Reject invalid geocoder coordinates before calling onPlaceSelect
          if (isValidCoordinate(lat, -90, 90) && isValidCoordinate(lon, -180, 180)) {
            const placeName = geoResult.address_components?.[0]?.long_name || trimmed;
            const address = geoResult.formatted_address;
            setLoading(false);
            setIsOpen(false);
            setSuggestions([]);
            if (onPlaceSelect) onPlaceSelect({ name: String(placeName), address: String(address || ''), lat, lon });
            return;
          }
        }
      } catch (e) {}
    }

    if (lookupId !== activeLookupRef.current) return;

    // 2. Check offline local database
    const local = searchPlacesFallback(trimmed, language)[0];
    if (local && isValidCoordinate(local.lat, -90, 90) && isValidCoordinate(local.lon, -180, 180)) {
      if (lookupId !== activeLookupRef.current) return;
      setLoading(false);
      setIsOpen(false);
      setSuggestions([]);
      if (onPlaceSelect) onPlaceSelect({ name: local.canonicalName || local.displayName, address: `${local.state}, ${local.country}`, lat: local.lat, lon: local.lon });
      return;
    }

    // 3. Check online backend village search
    try {
      const places = await apiService.searchPlaces(trimmed);
      if (lookupId !== activeLookupRef.current) return;
      if (places && places.length > 0) {
        const top = places[0];
        const sLat = isValidCoordinate(top.lat, -90, 90) ? top.lat : null;
        const sLon = isValidCoordinate(top.lon, -180, 180) ? top.lon : null;
        setLoading(false);
        setIsOpen(false);
        setSuggestions([]);
        if (onPlaceSelect) onPlaceSelect({ name: top.name, address: `${top.state}, ${top.country}`, lat: sLat, lon: sLon });
        return;
      }
    } catch (e) {}

    if (lookupId !== activeLookupRef.current) return;

    // 4. Fallback to name passthrough
    setLoading(false);
    setIsOpen(false);
    setSuggestions([]);
    if (onPlaceSelect) onPlaceSelect({ name: trimmed, lat: null, lon: null });
  };

  // Handle suggestion selection: instantly stop suggestions, fill input, and auto-fetch weather!
  const handleSelectSuggestion = async (item) => {
    // Invalidate any pending direct lookup
    activeLookupRef.current++;
    // 1. Instantly STOP suggestions, clear dropdown, and dismiss focus
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    setIsOpen(false);
    setSuggestions([]);
    setSelectedIndex(-1);
    setQuery(item.mainText);
    if (onQueryChange) onQueryChange(item.mainText);
    inputRef.current?.blur();

    // 2. Pre-resolve coordinates from item or local database
    let lat = isValidCoordinate(item.lat, -90, 90) ? item.lat : null;
    let lon = isValidCoordinate(item.lon, -180, 180) ? item.lon : null;
    let placeName = item.canonicalName || item.mainText;

    if (lat === null || lon === null) {
      const clean = item.mainText.split(',')[0].trim().toLowerCase();
      const local = searchPlacesFallback(clean, language)[0];
      if (local && isValidCoordinate(local.lat, -90, 90) && isValidCoordinate(local.lon, -180, 180)) {
        lat = local.lat;
        lon = local.lon;
        placeName = local.canonicalName || local.displayName || placeName;
      }
    }

    // 3. If Google Place prediction, attempt quick fetchFields with timeout
    if (item.isGoogle && item.rawSuggestion?.placePrediction?.toPlace && (lat === null || lon === null)) {
      setLoading(true);
      try {
        const place = item.rawSuggestion.placePrediction.toPlace();
        await Promise.race([
          place.fetchFields({
            fields: ['displayName', 'formattedAddress', 'location'],
            sessionToken: sessionToken || undefined
          }),
          new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 1800))
        ]);

        const rawLat = place.location?.lat;
        const rawLng = place.location?.lng;
        const pLat = typeof rawLat === 'function' ? rawLat.call(place.location) : Number(rawLat);
        const pLng = typeof rawLng === 'function' ? rawLng.call(place.location) : Number(rawLng);

        if (isValidCoordinate(pLat, -90, 90) && isValidCoordinate(pLng, -180, 180)) {
          lat = pLat;
          lon = pLng;
        }

        const resolvedName = extractText(place.displayName);
        if (resolvedName) {
          placeName = resolvedName;
        }

        // Reset session token for next search session
        if (placesLib && placesLib.AutocompleteSessionToken) {
          try {
            setSessionToken(new placesLib.AutocompleteSessionToken());
          } catch (e) {}
        }
      } catch (err) {
        console.warn('Place fields fetch fallback to geocoding:', err);
      } finally {
        setLoading(false);
      }
    } else if (item.isGoogle && item.placeId && (lat === null || lon === null) && window.google?.maps?.places?.PlacesService) {
      // Legacy PlacesService.getDetails
      try {
        await new Promise((resolve) => {
          const dummyDiv = document.createElement('div');
          const service = new window.google.maps.places.PlacesService(dummyDiv);
          service.getDetails({ placeId: item.placeId, fields: ['name', 'geometry', 'formatted_address'] }, (place, status) => {
            if (status === 'OK' && place && place.geometry?.location) {
              const pLat = place.geometry.location.lat();
              const pLng = place.geometry.location.lng();
              if (isValidCoordinate(pLat, -90, 90) && isValidCoordinate(pLng, -180, 180)) {
                lat = pLat;
                lon = pLng;
              }
              if (place.name) placeName = place.name;
            }
            resolve();
          });
        });
      } catch (e) {}
    }

    // If still missing coordinates, use Google Maps Geocoder
    if ((lat === null || lon === null) && window.google?.maps?.Geocoder) {
      try {
        const geocoder = new window.google.maps.Geocoder();
        const fullAddr = `${item.mainText}${item.secondaryText ? ', ' + item.secondaryText : ''}`;
        const geoRes = await new Promise((resolve) => {
          geocoder.geocode({ address: fullAddr, region: 'in' }, (res, status) => {
            if (status === 'OK' && res && res[0]?.geometry?.location) resolve(res[0]);
            else resolve(null);
          });
        });
        if (geoRes?.geometry?.location) {
          const loc = geoRes.geometry.location;
          const gLat = typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat);
          const gLon = typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng);
          if (isValidCoordinate(gLat, -90, 90) && isValidCoordinate(gLon, -180, 180)) {
            lat = gLat;
            lon = gLon;
          }
        }
      } catch (e) {}
    }

    // Reject invalid geocoder coordinates before calling onPlaceSelect
    const finalLat = isValidCoordinate(lat, -90, 90) ? lat : null;
    const finalLon = isValidCoordinate(lon, -180, 180) ? lon : null;

    // 4. Auto-fetch weather immediately!
    if (onPlaceSelect) {
      onPlaceSelect({
        name: placeName,
        address: item.secondaryText,
        lat: finalLat,
        lon: finalLon
      });
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (!isOpen || suggestions.length === 0) {
      if (e.key === 'Enter') {
        e.preventDefault();
        const trimmed = (query || '').trim();
        if (!trimmed) {
          if (onInvalidPlace) {
            onInvalidPlace(t('weather.emptyPlaceError', 'Please enter a valid place name or select from Google Maps recommendations.'));
          }
          return;
        }
        if (trimmed.length < 2) {
          if (onInvalidPlace) {
            onInvalidPlace(t('weather.shortPlaceError', 'Place name is too short. Please enter a valid location name or select from suggestions.'));
          }
          return;
        }
        if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
        setIsOpen(false);
        setSuggestions([]);
        inputRef.current?.blur();
        resolveDirectLocation(trimmed);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
        handleSelectSuggestion(suggestions[selectedIndex]);
      } else if (query.trim()) {
        const trimmed = query.trim();
        if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
        setIsOpen(false);
        setSuggestions([]);
        inputRef.current?.blur();
        resolveDirectLocation(trimmed);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setSuggestions([]);
    }
  };

  const handleClear = () => {
    activeLookupRef.current++;
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    setQuery('');
    if (onQueryChange) onQueryChange('');
    setSuggestions([]);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} translate="no" className="notranslate relative w-full">
      <div className="relative flex items-center">
        {/* Search icon */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-sky-600 flex items-center pointer-events-none">
          <Search size={18} />
        </div>

        {/* Place search input */}
        <input
          ref={inputRef}
          id="google-place-input"
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => {
            if (suggestions.length > 0) {
              setIsOpen(true);
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder={t('weather.searchPlaceholder', 'Search any place, city, district with Google Maps...')}
          disabled={disabled}
          className="w-full pl-11 pr-28 py-3.5 bg-sky-50/60 border-2 border-sky-300 hover:border-sky-400 focus:border-sky-600 rounded-2xl text-sm font-bold text-slate-900 focus:ring-4 focus:ring-sky-500/20 outline-none transition-all placeholder:text-slate-400 placeholder:font-medium shadow-xs"
        />

        {/* Right Action Icons: Spinner, Clear & Google Maps Badge */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
          {loading && <Loader2 className="animate-spin text-sky-600" size={16} />}

          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-sky-100 transition-colors"
              title="Clear input"
            >
              <X size={15} />
            </button>
          )}

          <span className="hidden sm:inline-flex items-center gap-1 bg-white/90 text-[10px] font-black uppercase tracking-wider text-sky-800 px-2 py-1 rounded-lg border border-sky-200 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Maps
          </span>
        </div>
      </div>

      {/* Google Maps Place Autocomplete Suggestions Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute z-50 left-0 right-0 mt-2 bg-white/98 backdrop-blur-md border-2 border-sky-300 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150 divide-y divide-sky-100">
          
          {/* Header indicator */}
          <div className="px-4 py-2 bg-gradient-to-r from-sky-50 to-teal-50 flex items-center justify-between text-[11px] font-bold text-sky-900 border-b border-sky-100">
            <span className="flex items-center gap-1.5">
              <Compass size={13} className="text-sky-600" />
              Suggested Places (Google Maps)
            </span>
            <span className="text-[10px] text-slate-400 font-semibold">
              Click to select & auto-fetch weather
            </span>
          </div>

          {/* Suggestion list */}
          <ul className="max-h-72 overflow-y-auto no-scrollbar py-1">
            {suggestions.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <li
                  key={item.id || idx}
                  onMouseDown={(e) => {
                    // Prevent blur before selection fires
                    e.preventDefault();
                  }}
                  onClick={() => handleSelectSuggestion(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`px-4 py-3 cursor-pointer flex items-center gap-3 transition-colors ${
                    isSelected ? 'bg-sky-100/90 text-sky-950 font-bold' : 'hover:bg-sky-50 text-slate-800'
                  }`}
                >
                  <div className={`p-2 rounded-xl shrink-0 transition-colors ${
                    isSelected ? 'bg-sky-600 text-white' : 'bg-sky-100 text-sky-700'
                  }`}>
                    <MapPin size={16} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-slate-900 truncate flex items-center gap-2">
                      <span>{extractText(item.mainText, 'Location')}</span>
                      {item.isGoogle && (
                        <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded">
                          Google Place
                        </span>
                      )}
                    </div>
                    {item.secondaryText && (
                      <div className="text-xs text-slate-500 font-medium truncate mt-0.5">
                        {extractText(item.secondaryText, '')}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Footer branding */}
          <div className="px-4 py-2 bg-slate-50 flex items-center justify-between text-[10px] text-slate-500 font-medium">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />
              <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
              <span className="w-2 h-2 rounded-full bg-yellow-500 inline-block" />
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
              <span className="font-bold text-slate-700">Google Maps Platform</span>
            </div>
            <span>Places API (New)</span>
          </div>

        </div>
      )}
    </div>
  );
};

export default GooglePlaceAutocomplete;
