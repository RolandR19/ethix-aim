import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Compass, Layers, MapPin, RotateCcw } from 'lucide-react';
import {
  COUNTRY_FILTERS,
  EXPEDITION_STOPS,
  ExpeditionCountryId,
  ExpeditionStop
} from '../data/expeditions';

interface WorldExpeditionMapProps {
  lang: 'en' | 'fr';
}

export const WorldExpeditionMap: React.FC<WorldExpeditionMapProps> = ({ lang }) => {
  const isFr = lang === 'fr';
  const [selectedCountry, setSelectedCountry] = useState<ExpeditionCountryId>('all');
  const [activeStop, setActiveStop] = useState<ExpeditionStop>(
    EXPEDITION_STOPS.find((s) => s.id === 'za-kruger') || EXPEDITION_STOPS[0]
  );
  const [mapStyle, setMapStyle] = useState<'osm' | 'topo'>('osm');

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const visibleStops = useMemo(() => {
    if (selectedCountry === 'all') return EXPEDITION_STOPS;
    return EXPEDITION_STOPS.filter((s) => s.country === selectedCountry);
  }, [selectedCountry]);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [22, 14],
      zoom: 2,
      minZoom: 2,
      maxZoom: 14,
      scrollWheelZoom: false,
      worldCopyJump: true
    });

    const markersGroup = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    markersLayerRef.current = markersGroup;

    const resizeTimer = window.setTimeout(() => {
      map.invalidateSize();
    }, 120);

    return () => {
      window.clearTimeout(resizeTimer);
      map.remove();
      mapInstanceRef.current = null;
      tileLayerRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const url =
      mapStyle === 'osm'
        ? 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        : 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png';

    const attribution =
      mapStyle === 'osm'
        ? '&copy; OpenStreetMap contributors'
        : 'Map data: &copy; OpenStreetMap contributors, SRTM | Style: &copy; OpenTopoMap';

    const layer = L.tileLayer(url, {
      attribution,
      maxZoom: mapStyle === 'topo' ? 14 : 18
    }).addTo(map);

    tileLayerRef.current = layer;
  }, [mapStyle]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const group = markersLayerRef.current;
    if (!map || !group) return;

    group.clearLayers();

    visibleStops.forEach((stop) => {
      const isSelected = activeStop?.id === stop.id;
      const marker = L.circleMarker([stop.lat, stop.lng], {
        radius: isSelected ? 9 : 6.5,
        fillColor: isSelected ? '#9A3412' : '#F5B700',
        color: '#0E100F',
        weight: isSelected ? 2.5 : 1.75,
        opacity: 1,
        fillOpacity: 0.95
      });

      const title = isFr ? stop.nameFr : stop.nameEn;
      const countryLabel = isFr ? stop.countryLabelFr : stop.countryLabelEn;
      const terrain = isFr ? stop.terrainFr : stop.terrainEn;
      const story = isFr ? stop.storyFr : stop.storyEn;

      marker.bindTooltip(`${title} · ${countryLabel}`, {
        direction: 'top',
        offset: [0, -8]
      });

      const popupEl = document.createElement('div');
      popupEl.style.fontFamily = 'Outfit, sans-serif';
      popupEl.style.maxWidth = '240px';
      popupEl.style.color = '#1C1917';

      const metaEl = document.createElement('div');
      metaEl.style.fontSize = '10px';
      metaEl.style.fontFamily = 'JetBrains Mono, monospace';
      metaEl.style.textTransform = 'uppercase';
      metaEl.style.letterSpacing = '0.08em';
      metaEl.style.color = '#9A3412';
      metaEl.style.marginBottom = '4px';
      metaEl.textContent = `${countryLabel} · ${terrain}`;

      const titleEl = document.createElement('div');
      titleEl.style.fontFamily = 'Playfair Display, serif';
      titleEl.style.fontWeight = '700';
      titleEl.style.fontSize = '16px';
      titleEl.style.marginBottom = '6px';
      titleEl.textContent = title;

      const storyEl = document.createElement('div');
      storyEl.style.fontSize = '12.5px';
      storyEl.style.lineHeight = '1.5';
      storyEl.style.color = '#44403C';
      storyEl.textContent = story;

      popupEl.append(metaEl, titleEl, storyEl);
      marker.bindPopup(popupEl);

      marker.on('click', () => {
        setActiveStop(stop);
      });

      marker.addTo(group);

      if (isSelected) {
        marker.bringToFront();
      }
    });
  }, [visibleStops, activeStop, isFr]);

  const handleSelectCountry = (countryId: ExpeditionCountryId) => {
    setSelectedCountry(countryId);
    const meta = COUNTRY_FILTERS.find((c) => c.id === countryId);
    const map = mapInstanceRef.current;

    if (map && meta) {
      map.flyTo(meta.center, meta.zoom, { duration: 0.9 });
    }

    if (countryId !== 'all') {
      const firstInCountry = EXPEDITION_STOPS.find((s) => s.country === countryId);
      if (firstInCountry) {
        setActiveStop(firstInCountry);
      }
    }
  };

  const handleSelectStop = (stop: ExpeditionStop) => {
    setActiveStop(stop);
    const map = mapInstanceRef.current;
    if (map) {
      map.flyTo([stop.lat, stop.lng], 8, { duration: 0.9 });
    }
  };

  const handleResetWorld = () => {
    setSelectedCountry('all');
    const map = mapInstanceRef.current;
    if (map) {
      map.flyTo([22, 14], 2, { duration: 0.9 });
    }
  };

  const countrySummaries = useMemo(() => {
    return COUNTRY_FILTERS.filter((f) => f.id !== 'all').map((filter) => ({
      ...filter,
      stops: EXPEDITION_STOPS.filter((s) => s.country === filter.id)
    }));
  }, []);

  return (
    <section
      id="map"
      className="py-24 px-6 bg-[var(--bg-canvas)] text-[var(--text-primary)] border-t border-[var(--border-subtle)]"
      aria-labelledby="expedition-map-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[var(--border-subtle)] mb-8">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-1 bg-[var(--accent)] inline-block" aria-hidden="true" />
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
                {isFr
                  ? 'Carte Open Source (OpenStreetMap & Leaflet) · Carnet de Voyages'
                  : 'Open-Source Map (OpenStreetMap & Leaflet) · Global Travel Log'}
              </p>
            </div>
            <h2
              id="expedition-map-heading"
              className="editorial-headline text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-strong)] mb-3"
            >
              {isFr
                ? `${EXPEDITION_STOPS.length} lieux explorés sur 5 continents`
                : `${EXPEDITION_STOPS.length} Places Explored Across 5 Continents`}
            </h2>
            <p className="text-[var(--text-muted)] text-sm sm:text-base max-w-2xl leading-relaxed">
              {isFr
                ? 'Des Alpes aux parcs sauvages d’Afrique du Sud, en passant par Hong Kong (déjà visité), la Côte d’Azur, la Guadeloupe, la Tasmanie, l’Europe et les États-Unis : cliquez sur un pays ou un repère pour explorer.'
                : 'From the French Alps and South African parks to Hong Kong (already visited), the Côte d’Azur, Guadeloupe, Tasmania, Europe, and the USA—click any country or marker to explore.'}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
            <button
              type="button"
              onClick={() => setMapStyle((prev) => (prev === 'osm' ? 'topo' : 'osm'))}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Layers size={14} />
              {mapStyle === 'osm'
                ? isFr
                  ? 'Vue Relief Topo'
                  : 'Topo Relief View'
                : isFr
                  ? 'Vue OpenStreetMap'
                  : 'OpenStreetMap View'}
            </button>
            <button
              type="button"
              onClick={handleResetWorld}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw size={14} />
              {isFr ? 'Vue Monde' : 'World View'}
            </button>
          </div>
        </div>

        {/* Country Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2 mb-6"
          role="tablist"
          aria-label={isFr ? 'Filtrer les destinations par pays' : 'Filter destinations by country'}
        >
          {COUNTRY_FILTERS.map((country) => {
            const count =
              country.id === 'all'
                ? EXPEDITION_STOPS.length
                : EXPEDITION_STOPS.filter((s) => s.country === country.id).length;
            const active = selectedCountry === country.id;
            return (
              <button
                key={country.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectCountry(country.id)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums border ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent)]'
                }`}
              >
                {isFr ? country.labelFr : country.labelEn} ({count})
              </button>
            );
          })}
        </div>

        {/* Interactive Open-Source Map + Destination Field Log */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch mb-14">
          <div className="lg:col-span-8 flex flex-col">
            <div className="relative flex-1 min-h-[460px] lg:min-h-[540px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden z-10">
              <div
                ref={mapContainerRef}
                className="w-full h-full min-h-[460px] lg:min-h-[540px]"
                aria-label={
                  isFr
                    ? `Carte interactive OpenStreetMap des ${EXPEDITION_STOPS.length} lieux visités par EthixAIM`
                    : `Interactive OpenStreetMap of ${EXPEDITION_STOPS.length} destinations visited by EthixAIM`
                }
              />
            </div>

            <div className="p-5 bg-[var(--bg-surface)] border-x border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[var(--accent)] mb-1">
                  {isFr ? activeStop.countryLabelFr : activeStop.countryLabelEn} ·{' '}
                  {isFr ? activeStop.terrainFr : activeStop.terrainEn} ·{' '}
                  <span className="tabular-nums">
                    {activeStop.lat.toFixed(2)}°, {activeStop.lng.toFixed(2)}°
                  </span>
                </p>
                <h3 className="editorial-headline text-xl font-bold text-[var(--text-strong)] mb-1">
                  {isFr ? activeStop.nameFr : activeStop.nameEn}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {isFr ? activeStop.storyFr : activeStop.storyEn}
                </p>
              </div>
              <Compass size={26} className="text-[var(--accent)] shrink-0 hidden sm:block" />
            </div>
          </div>

          <aside className="lg:col-span-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col max-h-[650px]">
            <div className="p-4 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
                {isFr ? 'Étapes enregistrées' : 'Logged Stops'}
              </span>
              <span className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
                {visibleStops.length} {isFr ? 'lieux' : 'places'}
              </span>
            </div>

            <div className="overflow-y-auto divide-y divide-[var(--border-subtle)] flex-1">
              {visibleStops.map((stop) => {
                const isSelected = activeStop.id === stop.id;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => handleSelectStop(stop)}
                    className={`w-full text-left p-4 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--bg-elevated)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className="font-semibold text-sm text-[var(--text-strong)] inline-flex items-center gap-1.5">
                        <MapPin
                          size={13}
                          className={
                            isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                          }
                        />
                        {isFr ? stop.nameFr : stop.nameEn}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--text-muted)] shrink-0">
                        {isFr ? stop.countryLabelFr : stop.countryLabelEn}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] line-clamp-2 pl-5">
                      {isFr ? stop.storyFr : stop.storyEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>

        {/* Complete Country-by-Country Index */}
        <div className="pt-10 border-t border-[var(--border-subtle)]">
          <p className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-6">
            {isFr
              ? 'Récapitulatif complet par pays — cliquez sur un lieu pour zoomer'
              : 'Complete Country-by-Country Index — click any place to zoom'}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {countrySummaries.map((group) => (
              <div
                key={group.id}
                className="p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
              >
                <div className="flex items-baseline justify-between mb-3 pb-2 border-b border-[var(--border-subtle)]">
                  <h3 className="editorial-headline text-lg font-bold text-[var(--text-strong)]">
                    {isFr ? group.labelFr : group.labelEn}
                  </h3>
                  <span className="text-xs font-mono text-[var(--accent)] tabular-nums">
                    {group.stops.length}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {group.stops.map((stop, idx) => (
                    <React.Fragment key={stop.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectStop(stop)}
                        className="hover:text-[var(--accent)] underline-offset-2 hover:underline transition-colors cursor-pointer"
                      >
                        {isFr ? stop.nameFr : stop.nameEn}
                      </button>
                      {idx < group.stops.length - 1 ? ' · ' : ''}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
