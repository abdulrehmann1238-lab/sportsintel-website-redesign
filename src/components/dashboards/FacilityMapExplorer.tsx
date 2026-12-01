import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Search,
  MapPin,
  Clock,
  ShieldCheck,
  Map as MapIcon,
  List,
  ArrowUpRight,
} from 'lucide-react';
import {
  DEMO_FACILITIES,
  DemoFacility,
  FacilityCategory,
} from '../../data/facilities';
import { Modal } from '../modals/Modal';
import { Button } from '../buttons/Button';
import { trackEvent } from '../../utils/analytics';

interface FacilityMapExplorerProps {
  compact?: boolean;
}

const CATEGORIES: FacilityCategory[] = [
  'All',
  'Combine Host Venue',
  'Performance Lab',
  'Turf & Field Complex',
  'Indoor Court Arena',
  'Strength & Conditioning',
];

const RADIUS_OPTIONS = ['Nationwide (Demo)', '25 miles', '50 miles', '100 miles'];

export const FacilityMapExplorer: React.FC<FacilityMapExplorerProps> = ({
  compact = false,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<FacilityCategory>('All');
  const [radius, setRadius] = useState<string>('Nationwide (Demo)');
  const [selectedId, setSelectedId] = useState<string>(DEMO_FACILITIES[0].id);
  const [detailFacility, setDetailFacility] = useState<DemoFacility | null>(null);
  const [mobileView, setMobileView] = useState<'list' | 'map'>('list');

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const filtered = useMemo(() => {
    return DEMO_FACILITIES.filter((fac) => {
      if (category !== 'All' && fac.category !== category) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const match =
          fac.name.toLowerCase().includes(q) ||
          fac.city.toLowerCase().includes(q) ||
          fac.state.toLowerCase().includes(q) ||
          fac.zip.includes(q) ||
          fac.region.toLowerCase().includes(q) ||
          fac.sports.some((s) => s.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });
  }, [category, query]);

  const selectedFacility =
    filtered.find((f) => f.id === selectedId) ?? filtered[0] ?? null;

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [38.2, -94.5],
      zoom: 4,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    // Clean, editorial neutral CartoDB Positron tiles (no API key required)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 18,
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Refresh map size when toggling mobile view
  useEffect(() => {
    if (mapInstanceRef.current) {
      window.setTimeout(() => {
        mapInstanceRef.current?.invalidateSize();
      }, 100);
    }
  }, [mobileView]);

  // Update Markers whenever filtered list or selectedId changes
  useEffect(() => {
    const layer = markersLayerRef.current;
    const map = mapInstanceRef.current;
    if (!layer || !map) return;

    layer.clearLayers();

    filtered.forEach((fac) => {
      const isSelected = selectedFacility?.id === fac.id;
      const icon = L.divIcon({
        className: 'si-marker-wrapper',
        html: `<div style="
          width:${isSelected ? '32px' : '24px'};
          height:${isSelected ? '32px' : '24px'};
          background:${isSelected ? '#C66A43' : '#172B3A'};
          border:2.5px solid #FFFFFF;
          border-radius:9999px;
          box-shadow:0 6px 16px rgba(23,28,32,0.28);
          display:flex;
          align-items:center;
          justify-content:center;
          transition:transform 0.18s ease;
          cursor:pointer;
        "><span style="width:6px;height:6px;background:#FFFFFF;border-radius:9999px;"></span></div>`,
        iconSize: isSelected ? [32, 32] : [24, 24],
        iconAnchor: isSelected ? [16, 16] : [12, 12],
      });

      const marker = L.marker([fac.lat, fac.lng], { icon });
      marker.on('click', () => {
        setSelectedId(fac.id);
        trackEvent('facility_marker_select', 'engagement', { facility: fac.name });
      });
      marker.bindTooltip(`${fac.name} (${fac.city}, ${fac.state})`, {
        direction: 'top',
        offset: [0, -12],
      });
      marker.addTo(layer);
    });
  }, [filtered, selectedFacility?.id]);

  const handleSelectCard = (fac: DemoFacility, openModal = false) => {
    setSelectedId(fac.id);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([fac.lat, fac.lng], 6, { duration: 0.65 });
    }
    if (openModal) {
      setDetailFacility(fac);
    }
    trackEvent('facility_card_select', 'engagement', { facility: fac.name });
  };

  return (
    <div className="bg-white border border-[#E9ECE9] rounded-[6px] shadow-[0_20px_50px_rgba(23,28,32,0.06)] overflow-hidden">
      {/* Top Search & Filters */}
      <div className="p-4 sm:p-5 bg-[#F7F7F3] border-b border-[#E9ECE9] space-y-3">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#64717B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by city, ZIP code, sport, or facility name (e.g. Baltimore, 78704)..."
              aria-label="Search facilities by city or ZIP"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#E9ECE9] rounded-[3px] focus:border-[#172B3A] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap sm:flex-nowrap gap-2.5">
            <select
              aria-label="Filter by facility category"
              value={category}
              onChange={(e) => setCategory(e.target.value as FacilityCategory)}
              className="flex-1 sm:w-48 px-3 py-2.5 text-xs font-medium bg-white border border-[#E9ECE9] rounded-[3px] text-[#171C20] cursor-pointer"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Categories' : c}
                </option>
              ))}
            </select>
            <select
              aria-label="Search radius"
              value={radius}
              onChange={(e) => setRadius(e.target.value)}
              className="flex-1 sm:w-44 px-3 py-2.5 text-xs font-medium bg-white border border-[#E9ECE9] rounded-[3px] text-[#171C20] cursor-pointer"
            >
              {RADIUS_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  Radius: {r}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64717B]">
          <span>
            Showing <strong className="text-[#171C20]">{filtered.length}</strong> illustrative sample facilities · Demo locations only
          </span>
          {/* Mobile Map / List Toggle */}
          <div className="inline-flex lg:hidden p-0.5 bg-white border border-[#E9ECE9] rounded-[3px]">
            <button
              type="button"
              onClick={() => setMobileView('list')}
              className={`px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 rounded-[2px] cursor-pointer ${
                mobileView === 'list' ? 'bg-[#172B3A] text-white' : 'text-[#64717B]'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>List</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileView('map')}
              className={`px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 rounded-[2px] cursor-pointer ${
                mobileView === 'map' ? 'bg-[#172B3A] text-white' : 'text-[#64717B]'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Map</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Split: 60% Interactive Map + 40% Facility Results */}
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 ${
          compact ? 'lg:h-[520px]' : 'lg:h-[640px]'
        }`}
      >
        {/* Interactive Map Column (60% = 7/12 cols) */}
        <div
          className={`lg:col-span-7 relative bg-[#ECEEEB] ${
            mobileView === 'map' ? 'block h-[420px]' : 'hidden lg:block'
          } lg:h-full`}
        >
          <div ref={mapContainerRef} className="w-full h-full" />

          {/* Selected Facility Floating Editorial Bar */}
          {selectedFacility && (
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-[360px] z-[400] bg-white/95 backdrop-blur-sm border border-[#E9ECE9] rounded-[4px] p-4 shadow-xl">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-[#C66A43]">
                    {selectedFacility.category}
                  </span>
                  <h4 className="font-display text-sm font-bold text-[#171C20] mt-0.5">
                    {selectedFacility.name}
                  </h4>
                  <p className="text-xs text-[#64717B] mt-0.5">
                    {selectedFacility.city}, {selectedFacility.state} {selectedFacility.zip}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailFacility(selectedFacility)}
                  className="px-3 py-1.5 bg-[#172B3A] text-white text-[11px] font-display font-semibold uppercase tracking-[0.1em] rounded-[3px] hover:bg-[#1F394D] shrink-0 cursor-pointer"
                >
                  Details
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Results Panel (40% = 5/12 cols) */}
        <div
          className={`lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#E9ECE9] overflow-y-auto divide-y divide-[#E9ECE9] ${
            mobileView === 'list' ? 'block' : 'hidden lg:block'
          }`}
        >
          {filtered.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-display text-sm font-bold text-[#171C20]">
                No sample facilities matched “{query}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="mt-3 text-xs font-display font-semibold uppercase tracking-[0.12em] text-[#C66A43] hover:underline cursor-pointer"
              >
                Show All Sample Venues
              </button>
            </div>
          ) : (
            filtered.map((fac) => {
              const active = selectedFacility?.id === fac.id;
              return (
                <div
                  key={fac.id}
                  onClick={() => handleSelectCard(fac, false)}
                  className={`p-4 sm:p-5 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F1ECE4]/65 border-l-2 border-l-[#C66A43]'
                      : 'hover:bg-[#F7F7F3]/80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B]">
                        {fac.category}
                      </span>
                      <h4 className="font-display text-base font-bold text-[#171C20] mt-0.5">
                        {fac.name}
                      </h4>
                      <p className="text-xs text-[#64717B] mt-1 inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#172B3A]" />
                        <span>
                          {fac.city}, {fac.state} {fac.zip} · {fac.region}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {fac.testingCapabilities.slice(0, 2).map((cap) => (
                      <span
                        key={cap}
                        className="px-2 py-0.5 text-[11px] bg-white border border-[#E9ECE9] text-[#172B3A] rounded-[2px]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3.5 flex items-center justify-between">
                    <span className="text-[11px] text-[#64717B]">
                      {fac.sports.slice(0, 3).join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectCard(fac, true);
                      }}
                      className="text-xs font-display font-semibold uppercase tracking-[0.1em] text-[#172B3A] hover:text-[#C66A43] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Facility</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Facility Detail Modal */}
      <Modal
        open={detailFacility !== null}
        onClose={() => setDetailFacility(null)}
        title={detailFacility?.name ?? ''}
        subtitle={
          detailFacility
            ? `${detailFacility.category} · ${detailFacility.address}`
            : undefined
        }
      >
        {detailFacility && (
          <div className="space-y-5">
            <div className="aspect-[16/9] rounded-[4px] overflow-hidden bg-[#171C20]">
              <img
                src={detailFacility.image}
                alt={detailFacility.name}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-sm text-[#64717B] leading-relaxed">
              {detailFacility.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
                <span className="text-[10px] font-display font-bold uppercase tracking-[0.14em] text-[#64717B]">
                  Surfaces &amp; Zones
                </span>
                <ul className="mt-2 space-y-1 text-xs text-[#171C20]">
                  {detailFacility.surfaces.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
                <span className="text-[10px] font-display font-bold uppercase tracking-[0.14em] text-[#64717B]">
                  Testing Capabilities
                </span>
                <ul className="mt-2 space-y-1 text-xs text-[#171C20]">
                  {detailFacility.testingCapabilities.map((t) => (
                    <li key={t} className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C66A43]" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#E9ECE9]">
              <div className="flex items-center gap-2 text-xs text-[#64717B]">
                <Clock className="w-4 h-4 text-[#172B3A]" />
                <span>{detailFacility.hours}</span>
              </div>
              <Button to="/contact" withArrow size="sm">
                Inquire About Hosting a Combine
              </Button>
            </div>
            <p className="text-[11px] text-[#64717B]">
              Note: Fictional demonstration venue illustrating Sports Intel’s facility discovery experience.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
};
