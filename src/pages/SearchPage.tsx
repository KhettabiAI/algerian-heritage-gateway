import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Search,
  SlidersHorizontal,
  X,
  Star,
  MapPin,
  Clock,
  RotateCcw,
  Sparkles,
  Lock,
} from 'lucide-react';
import ItemCard from '@/components/ItemCard';
import {
  archiveItems,
  algerianWilayas,
  heritageCategories,
  historicalPeriods,
  type HeritageCategory,
  type AccessLevel,
} from '@/data/mockData';
import { useFavorites } from '@/hooks/useFavorites';

const SearchPage = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { favorites } = useFavorites();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedWilaya, setSelectedWilaya] = useState(searchParams.get('wilaya') || '');
  const [selectedCategory, setSelectedCategory] = useState<HeritageCategory | ''>(
    (searchParams.get('category') as HeritageCategory) || ''
  );
  const [selectedPeriod, setSelectedPeriod] = useState(searchParams.get('period') || '');
  const [selectedKeyword, setSelectedKeyword] = useState(searchParams.get('keyword') || '');
  const [onlyFavorites, setOnlyFavorites] = useState(searchParams.get('fav') === 'true');
  const [accessLevel, setAccessLevel] = useState<AccessLevel | null>(null);
  const [sortBy, setSortBy] = useState('relevance');

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setQuery(prev => (prev !== q ? q : prev));
    const cat = searchParams.get('category') as HeritageCategory;
    if (cat) setSelectedCategory(prev => (prev !== cat ? cat : prev));
    const wil = searchParams.get('wilaya');
    if (wil) setSelectedWilaya(prev => (prev !== wil ? wil : prev));
    const per = searchParams.get('period');
    if (per) setSelectedPeriod(prev => (prev !== per ? per : prev));
    const kw = searchParams.get('keyword');
    if (kw) setSelectedKeyword(prev => (prev !== kw ? kw : prev));
    if (searchParams.get('fav') === 'true') setOnlyFavorites(true);
  }, [searchParams]);

  const handleResetFilters = () => {
    setQuery('');
    setSelectedWilaya('');
    setSelectedCategory('');
    setSelectedPeriod('');
    setSelectedKeyword('');
    setOnlyFavorites(false);
    setAccessLevel(null);
    setSearchParams({});
  };

  // Extract all distinct keywords from items
  const popularKeywords = useMemo(() => {
    const counts = new Map<string, number>();
    archiveItems.forEach(item => {
      item.keywords.forEach(kw => {
        counts.set(kw, (counts.get(kw) || 0) + 1);
      });
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([kw]) => kw);
  }, []);

  const results = useMemo(() => {
    let filtered = archiveItems;

    // Filter: Query
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      filtered = filtered.filter(item => {
        return (
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.wilaya.toLowerCase().includes(q) ||
          item.commune.toLowerCase().includes(q) ||
          item.historicalPeriod.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.keywords.some(k => k.toLowerCase().includes(q)) ||
          item.sources.some(s => s.title.toLowerCase().includes(q) || (s.author && s.author.toLowerCase().includes(q)))
        );
      });
    }

    // Filter: Wilaya
    if (selectedWilaya) {
      filtered = filtered.filter(item => item.wilaya === selectedWilaya);
    }

    // Filter: Category (Type de patrimoine)
    if (selectedCategory) {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    // Filter: Historical Period
    if (selectedPeriod) {
      filtered = filtered.filter(
        item => item.historicalPeriodId === selectedPeriod || item.historicalPeriod.includes(selectedPeriod)
      );
    }

    // Filter: Keyword
    if (selectedKeyword) {
      filtered = filtered.filter(item => item.keywords.includes(selectedKeyword));
    }

    // Filter: Access level
    if (accessLevel) {
      filtered = filtered.filter(item => item.accessLevel === accessLevel);
    }

    // Filter: Only Favorites
    if (onlyFavorites) {
      filtered = filtered.filter(item => favorites.includes(item.id));
    }

    // Sorting
    if (sortBy === 'alphabetical') {
      filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'wilaya') {
      filtered = [...filtered].sort((a, b) => a.wilaya.localeCompare(b.wilaya));
    }

    return filtered;
  }, [
    query,
    selectedWilaya,
    selectedCategory,
    selectedPeriod,
    selectedKeyword,
    onlyFavorites,
    accessLevel,
    sortBy,
    favorites,
  ]);

  const activeFiltersCount =
    (selectedWilaya ? 1 : 0) +
    (selectedCategory ? 1 : 0) +
    (selectedPeriod ? 1 : 0) +
    (selectedKeyword ? 1 : 0) +
    (accessLevel ? 1 : 0) +
    (onlyFavorites ? 1 : 0);

  // Quick preset test from recommendation: Wilaya: Oran + Type: Patrimoine architectural
  const applyOranPreset = () => {
    setSelectedWilaya('وهران');
    setSelectedCategory('Patrimoine architectural');
    setSelectedPeriod('');
    setSelectedKeyword('');
    setOnlyFavorites(false);
  };

  const FilterControls = () => (
    <div className="space-y-6">
      {/* Quick Favorites Toggle */}
      <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 p-3.5">
        <label className="flex items-center justify-between cursor-pointer">
          <div className="flex items-center gap-2">
            <Star className={`h-4 w-4 ${onlyFavorites ? 'fill-amber-500 text-amber-500' : 'text-amber-600'}`} />
            <span className="text-sm font-semibold text-amber-950 dark:text-amber-200">
              {t('favorites.onlyFavoritesLabel')}
            </span>
          </div>
          <input
            type="checkbox"
            checked={onlyFavorites}
            onChange={e => setOnlyFavorites(e.target.checked)}
            className="rounded accent-amber-500 h-4 w-4"
          />
        </label>
      </div>

      {/* Wilaya Filter */}
      <div>
        <label className="block text-xs font-bold text-foreground mb-2 flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-primary" />
          {t('search.wilayaFilter')}
        </label>
        <select
          value={selectedWilaya}
          onChange={e => setSelectedWilaya(e.target.value)}
          className="w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary/20"
        >
          <option value="">{t('search.allWilayas')}</option>
          {algerianWilayas.map(w => (
            <option key={w} value={w}>
              {w}
            </option>
          ))}
        </select>
      </div>

      {/* Category / Type de patrimoine Filter */}
      <div>
        <label className="block text-xs font-bold text-foreground mb-2">
          {t('search.categoryFilter')}
        </label>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('')}
            className={`w-full text-start px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
              selectedCategory === ''
                ? 'bg-primary text-primary-foreground'
                : 'text-foreground hover:bg-muted'
            }`}
          >
            {t('search.allCategories')}
          </button>
          {heritageCategories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`w-full text-start px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-primary text-primary-foreground shadow-xs'
                  : 'text-foreground hover:bg-muted'
              }`}
            >
              {t(`categories.${cat}`, cat)}
            </button>
          ))}
        </div>
      </div>

      {/* Historical Period Filter */}
      <div>
        <label className="block text-xs font-bold text-foreground mb-2 flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-primary" />
          {t('search.periodFilter')}
        </label>
        <select
          value={selectedPeriod}
          onChange={e => setSelectedPeriod(e.target.value)}
          className="w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary/20"
        >
          <option value="">{t('search.allPeriods')}</option>
          {historicalPeriods.map(p => (
            <option key={p.id} value={p.id}>
              {t(p.labelKey)} ({p.dateRange})
            </option>
          ))}
        </select>
      </div>

      {/* Access Level Filter */}
      <div>
        <label className="block text-xs font-bold text-foreground mb-2 flex items-center gap-1.5">
          <Lock className="h-3.5 w-3.5 text-primary" />
          {t('search.accessLevel')}
        </label>
        <div className="space-y-1.5">
          {([null, 1, 2, 3] as (AccessLevel | null)[]).map(level => (
            <label key={String(level)} className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
              <input
                type="radio"
                name="access"
                checked={accessLevel === level}
                onChange={() => setAccessLevel(level)}
                className="accent-primary"
              />
              {level === null
                ? t('search.all')
                : level === 1
                  ? t('accessLevels.public')
                  : level === 2
                    ? t('accessLevels.registered')
                    : t('accessLevels.restricted')}
            </label>
          ))}
        </div>
      </div>

      {/* Keyword Filter */}
      <div>
        <label className="block text-xs font-bold text-foreground mb-2">
          {t('search.keywordFilter')}
        </label>
        <div className="flex flex-wrap gap-1.5">
          {popularKeywords.map(kw => (
            <button
              key={kw}
              type="button"
              onClick={() => setSelectedKeyword(selectedKeyword === kw ? '' : kw)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                selectedKeyword === kw
                  ? 'bg-primary text-primary-foreground ring-1 ring-primary'
                  : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
              }`}
            >
              #{kw}
            </button>
          ))}
        </div>
      </div>

      {/* Reset button */}
      {activeFiltersCount > 0 && (
        <button
          onClick={handleResetFilters}
          className="w-full flex items-center justify-center gap-2 rounded-xl border border-border px-3 py-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t('search.resetFilters')}
        </button>
      )}
    </div>
  );

  return (
    <div className="container-app py-8 max-w-7xl mx-auto">
      {/* Title & Presets Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-foreground">
            {t('search.title')}
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {t('search.bibliotechSearchDescription')}
          </p>
        </div>

        {/* Quick Recommended Example preset button */}
        <button
          onClick={applyOranPreset}
          className="inline-flex items-center gap-2 rounded-xl bg-primary/10 border border-primary/20 px-3.5 py-2 text-xs font-semibold text-primary hover:bg-primary/20 transition-all self-start md:self-auto"
        >
          <Sparkles className="h-4 w-4" />
          <span>{t('search.exampleOranFilter')}</span>
        </button>
      </div>

      {/* Search Input Bar */}
      <div className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={t('search.placeholderAdvanced')}
            className="w-full rounded-2xl border border-border bg-card ps-11 pe-10 py-3.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm shadow-xs"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute end-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <button
          onClick={() => setFiltersOpen(!filtersOpen)}
          className="lg:hidden flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3.5 text-foreground hover:bg-muted transition-colors shadow-xs"
        >
          <SlidersHorizontal className="h-4 w-4" />
          <span className="text-xs font-semibold">{t('search.filters')}</span>
          {activeFiltersCount > 0 && (
            <span className="rounded-full bg-primary text-primary-foreground px-1.5 py-0.5 text-[10px] font-bold">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      <div className="flex gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="sticky top-20 rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
              <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-primary" />
                {t('search.filters')}
              </h3>
              {activeFiltersCount > 0 && (
                <span className="rounded-full bg-primary/10 text-primary text-xs font-semibold px-2 py-0.5">
                  {activeFiltersCount}
                </span>
              )}
            </div>
            <FilterControls />
          </div>
        </aside>

        {/* Mobile Filters Drawer Modal */}
        {filtersOpen && (
          <div
            className="lg:hidden fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
            onClick={() => setFiltersOpen(false)}
          >
            <div
              className="absolute end-0 top-0 bottom-0 w-80 max-w-[85vw] bg-card border-s border-border p-6 shadow-2xl overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-5 border-b border-border pb-3">
                <h3 className="font-bold text-foreground text-base">{t('search.filters')}</h3>
                <button
                  onClick={() => setFiltersOpen(false)}
                  className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <FilterControls />
            </div>
          </div>
        )}

        {/* Results Area */}
        <div className="flex-1">
          {/* Active filter badges bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-foreground">
                {t('search.results', { count: results.length })}
              </span>

              {selectedWilaya && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary">
                  {selectedWilaya}
                  <button onClick={() => setSelectedWilaya('')}>×</button>
                </span>
              )}

              {selectedCategory && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary">
                  {t(`categories.${selectedCategory}`, selectedCategory)}
                  <button onClick={() => setSelectedCategory('')}>×</button>
                </span>
              )}

              {selectedPeriod && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary">
                  {t(`periods.${selectedPeriod}`, selectedPeriod)}
                  <button onClick={() => setSelectedPeriod('')}>×</button>
                </span>
              )}

              {selectedKeyword && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary">
                  #{selectedKeyword}
                  <button onClick={() => setSelectedKeyword('')}>×</button>
                </span>
              )}

              {onlyFavorites && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 px-3 py-0.5 text-xs font-medium">
                  ⭐ {t('favorites.favoritesOnly')}
                  <button onClick={() => setOnlyFavorites(false)}>×</button>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground hidden sm:inline">{t('search.sortBy')}:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground"
              >
                <option value="relevance">{t('search.relevance')}</option>
                <option value="alphabetical">{t('search.alphabetical')}</option>
                <option value="wilaya">{t('search.byWilaya')}</option>
              </select>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {results.map(item => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>

          {/* Empty State */}
          {results.length === 0 && (
            <div className="py-20 text-center rounded-2xl border border-dashed border-border p-8 bg-card/50">
              <Search className="h-12 w-12 mx-auto mb-3 text-muted-foreground/40" />
              <h3 className="font-bold text-foreground text-lg mb-1">{t('search.noResultsTitle')}</h3>
              <p className="text-muted-foreground text-sm max-w-md mx-auto mb-5">
                {t('search.noResults')}
              </p>
              <button
                onClick={handleResetFilters}
                className="rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
              >
                {t('search.resetFilters')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
