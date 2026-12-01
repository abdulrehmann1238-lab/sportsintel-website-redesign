import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  Bookmark,
  ArrowRight,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react';
import {
  MARKETPLACE_LISTINGS,
  MarketplaceCategory,
  MarketplaceListing,
} from '../../data/marketplace';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Reveal } from '../../components/layout/Reveal';
import { Button } from '../../components/buttons/Button';
import { Modal } from '../../components/modals/Modal';
import { trackEvent } from '../../utils/analytics';

const CATEGORIES: MarketplaceCategory[] = [
  'All',
  'Training',
  'Facilities',
  'Events',
  'Coaching',
  'Sports Services',
  'Development Resources',
];

export const MarketplacePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('category') as MarketplaceCategory | null;

  const [category, setCategory] = useState<MarketplaceCategory>(
    initialCat && CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [region, setRegion] = useState('All');
  const [sortBy, setSortBy] = useState<'featured' | 'name' | 'category'>('featured');
  const [search, setSearch] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favorites, setFavorites] = useLocalStorage<string[]>('si_marketplace_favorites_v1', [
    'mkt-1',
    'mkt-3',
  ]);
  const [selectedListing, setSelectedListing] = useState<MarketplaceListing | null>(null);

  useEffect(() => {
    const param = searchParams.get('category') as MarketplaceCategory | null;
    if (param && CATEGORIES.includes(param)) {
      setCategory(param);
    }
  }, [searchParams]);

  const regions = useMemo(
    () => ['All', ...Array.from(new Set(MARKETPLACE_LISTINGS.map((l) => l.region))).sort()],
    []
  );

  const filtered = useMemo(() => {
    const base = MARKETPLACE_LISTINGS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (region !== 'All' && item.region !== region) return false;
      if (onlyFavorites && !favorites.includes(item.id)) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const match =
          item.name.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q) ||
          item.sportFocus.toLowerCase().includes(q) ||
          item.shortDescription.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    return [...base].sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'category') return a.category.localeCompare(b.category);
      return Number(b.featured) - Number(a.featured);
    });
  }, [category, region, onlyFavorites, favorites, search, sortBy]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
    trackEvent('marketplace_toggle_favorite', 'engagement', { listingId: id });
  };

  return (
    <div className="bg-[#F7F7F3] text-[#171C20] pt-20">
      {/* Header */}
      <section className="py-16 sm:py-24 border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                <span className="h-[1px] w-6 bg-[#C66A43]" />
                Sports Marketplace · Illustrative Concept
              </span>
              <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold text-[#171C20] leading-[1.02]">
                DISCOVER MORE.
                <br />
                CONNECT BETTER.
                <br />
                MOVE FORWARD.
              </h1>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-5 space-y-3">
              <p className="text-base text-[#64717B] leading-relaxed">
                Explore curated training programs, indoor complexes, regional combines, coaching services, and athlete development resources across the Sports Intel ecosystem.
              </p>
              <p className="text-xs text-[#64717B]">
                All listings below are illustrative sample entries showcasing marketplace navigation and filtering—no live commercial transactions or verified partner inventory.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Search, Category Nav, Filters */}
      <section className="py-10 sm:py-14 bg-white border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-6">
          {/* Search + Location + Sort + Saved */}
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#64717B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search training labs, combines, cities, or sports..."
                aria-label="Search marketplace listings"
                className="w-full pl-10 pr-4 py-3 text-sm bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px] focus:bg-white focus:border-[#172B3A] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
              <div className="hidden sm:flex items-center text-[#64717B]">
                <SlidersHorizontal className="w-4 h-4" />
              </div>
              <select
                aria-label="Filter by region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="flex-1 sm:w-44 px-3.5 py-3 text-xs font-medium bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px] cursor-pointer"
              >
                {regions.map((r) => (
                  <option key={r} value={r}>
                    {r === 'All' ? 'All Regions' : r}
                  </option>
                ))}
              </select>
              <select
                aria-label="Sort listings"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'featured' | 'name' | 'category')}
                className="flex-1 sm:w-44 px-3.5 py-3 text-xs font-medium bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="name">Sort: Name (A–Z)</option>
                <option value="category">Sort: Category</option>
              </select>
              <button
                type="button"
                onClick={() => setOnlyFavorites(!onlyFavorites)}
                className={`px-4 py-3 text-xs font-display font-semibold uppercase tracking-[0.1em] rounded-[3px] border inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  onlyFavorites
                    ? 'bg-[#172B3A] text-white border-[#172B3A]'
                    : 'bg-[#F7F7F3] text-[#171C20] border-[#E9ECE9] hover:border-[#D9D0C3]'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-current' : ''}`} />
                <span>Saved ({favorites.length})</span>
              </button>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  trackEvent('marketplace_category', 'filter', { category: cat });
                }}
                className={`px-4 py-2 text-xs font-display font-semibold uppercase tracking-[0.11em] rounded-[3px] border transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#172B3A] text-white border-[#172B3A]'
                    : 'bg-white text-[#171C20] border-[#E9ECE9] hover:border-[#D9D0C3]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Listing Grid */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          {filtered.length === 0 ? (
            <div className="py-20 px-6 bg-white border border-[#E9ECE9] rounded-[6px] text-center max-w-xl mx-auto">
              <h3 className="font-display text-xl font-bold text-[#171C20]">
                No illustrative listings matched your filters.
              </h3>
              <p className="mt-2 text-sm text-[#64717B]">
                Try broadening your search keywords, switching categories, or clearing saved-only filtering.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setRegion('All');
                  setSearch('');
                  setOnlyFavorites(false);
                }}
                className="mt-5 px-5 py-2.5 bg-[#172B3A] text-white text-xs font-display font-semibold uppercase tracking-[0.14em] rounded-[3px] cursor-pointer"
              >
                Reset Marketplace Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => {
                const isFav = favorites.includes(item.id);
                return (
                  <article
                    key={item.id}
                    onClick={() => setSelectedListing(item)}
                    className="group bg-white border border-[#E9ECE9] rounded-[4px] overflow-hidden hover:border-[#D9D0C3] transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-[#171C20] relative overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <span className="px-2.5 py-1 bg-[#171C20]/85 text-white text-[10px] font-display font-semibold uppercase tracking-[0.14em] rounded-[2px]">
                            {item.category}
                          </span>
                          {item.featured && (
                            <span className="px-2 py-1 bg-[#C66A43] text-white text-[10px] font-display font-semibold uppercase tracking-[0.12em] rounded-[2px]">
                              Featured
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(item.id);
                          }}
                          aria-label={isFav ? `Remove ${item.name} from saved` : `Save ${item.name}`}
                          className={`absolute top-3 right-3 p-2 rounded-[3px] backdrop-blur-sm transition-colors cursor-pointer ${
                            isFav
                              ? 'bg-[#172B3A] text-white'
                              : 'bg-white/90 text-[#171C20] hover:bg-white'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                        </button>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between text-xs text-[#64717B]">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#172B3A]" />
                            {item.location}
                          </span>
                          <span>{item.format}</span>
                        </div>
                        <h3 className="mt-2.5 font-display text-lg font-bold text-[#171C20] group-hover:text-[#172B3A]">
                          {item.name}
                        </h3>
                        <p className="mt-2 text-sm text-[#64717B] leading-relaxed">
                          {item.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-[#E9ECE9] bg-[#F7F7F3]/50 flex items-center justify-between text-xs">
                      <span className="text-[#64717B]">{item.sportFocus}</span>
                      <span className="font-display font-semibold uppercase tracking-[0.12em] text-[#172B3A] inline-flex items-center gap-1">
                        Details
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Listing Detail Modal */}
      <Modal
        open={selectedListing !== null}
        onClose={() => setSelectedListing(null)}
        title={selectedListing?.name ?? ''}
        subtitle={
          selectedListing
            ? `${selectedListing.category} · ${selectedListing.location} · Illustrative Sample`
            : undefined
        }
      >
        {selectedListing && (
          <div className="space-y-5">
            <div className="aspect-[16/9] rounded-[4px] overflow-hidden bg-[#171C20]">
              <img
                src={selectedListing.image}
                alt={selectedListing.name}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-sm text-[#64717B] leading-relaxed">
              {selectedListing.fullDescription}
            </p>
            <div className="p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
              <span className="text-[10px] font-display font-bold uppercase tracking-[0.14em] text-[#172B3A]">
                Included Highlights
              </span>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#171C20]">
                {selectedListing.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C66A43] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#E9ECE9]">
              <button
                type="button"
                onClick={() => toggleFavorite(selectedListing.id)}
                className="px-4 py-2.5 border border-[#E9ECE9] rounded-[3px] text-xs font-display font-semibold uppercase tracking-[0.12em] text-[#171C20] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${
                    favorites.includes(selectedListing.id) ? 'fill-current text-[#C66A43]' : ''
                  }`}
                />
                <span>
                  {favorites.includes(selectedListing.id) ? 'Saved in Favorites' : 'Save Listing'}
                </span>
              </button>
              <Button to="/contact" size="sm" withArrow>
                Inquire About Marketplace Listing
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
