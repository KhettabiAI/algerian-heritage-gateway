import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import ItemCard from '@/components/ItemCard';
import { archiveItems, algerianWilayas, culturalCategories, archivalCenters } from '@/data/mockData';
import type { ContentType, AccessLevel } from '@/data/mockData';

const SearchPage = () => {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [contentTypes, setContentTypes] = useState<ContentType[]>([]);
  const [accessLevel, setAccessLevel] = useState<AccessLevel | null>(null);
  const [sourceCenter, setSourceCenter] = useState('');
  const [region, setRegion] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('date');

  const toggleContentType = (ct: ContentType) => {
    setContentTypes(prev => prev.includes(ct) ? prev.filter(x => x !== ct) : [...prev, ct]);
  };

  const results = useMemo(() => {
    let filtered = archiveItems;
    if (query) {
      filtered = filtered.filter(i => {
        const q = query.trim();
        if (!q) return true;

        return (
          i.title.includes(q) ||
          i.description.includes(q) ||
          i.location.includes(q) ||
          i.category.includes(q) ||
          i.keywords.some(k => k.includes(q)) ||
          i.semanticMetadata.indexingTerms.some(term => term.includes(q)) ||
          i.semanticMetadata.expandedKeywords.some(keyword => keyword.includes(q)) ||
          i.semanticMetadata.heritageDepthAxes.some(axis => axis.includes(q)) ||
          i.semanticMetadata.inquiryPrompts.some(prompt => prompt.includes(q)) ||
          i.semanticMetadata.semanticNormalizationNote.includes(q) ||
          i.semanticMetadata.thesaurusLinks.some(link => link.term.includes(q) || link.source.includes(q)) ||
          i.institutional?.sourceInstitution.name.includes(q) ||
          i.ontologyTags?.some(tag => tag.label.includes(q) || tag.identifier.includes(q)) ||
          i.linkedAssets?.some(link => link.targetItemId.includes(q))
        );
      });
    }
    if (contentTypes.length) filtered = filtered.filter(i => contentTypes.includes(i.contentType));
    if (accessLevel) filtered = filtered.filter(i => i.accessLevel === accessLevel);
    if (sourceCenter) filtered = filtered.filter(i => i.institutional?.sourceInstitution.code === sourceCenter);
    if (region) filtered = filtered.filter(i => i.location === region);
    if (category) filtered = filtered.filter(i => i.category === category);
    if (sortBy === 'date') filtered = [...filtered].sort((a, b) => a.date.localeCompare(b.date));
    if (sortBy === 'newest') filtered = [...filtered].sort((a, b) => b.date.localeCompare(a.date));
    return filtered;
  }, [query, contentTypes, accessLevel, sourceCenter, region, category, sortBy]);

  const ctOptions: { key: ContentType; label: string }[] = [
    { key: 'video', label: t('contentTypes.video') },
    { key: 'audio', label: t('contentTypes.audio') },
    { key: 'image', label: t('contentTypes.image') },
    { key: 'pdf', label: t('contentTypes.pdf') },
    { key: 'text', label: t('contentTypes.text') },
  ];

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Content Type */}
      <div>
        <h4 className="font-semibold text-foreground text-sm mb-3">{t('search.contentType')}</h4>
        <div className="space-y-2">
          {ctOptions.map(ct => (
            <label key={ct.key} className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
              <input type="checkbox" checked={contentTypes.includes(ct.key)} onChange={() => toggleContentType(ct.key)} className="rounded border-border accent-primary" />
              {ct.label}
            </label>
          ))}
        </div>
      </div>

      {/* Access Level */}
      <div>
        <h4 className="font-semibold text-foreground text-sm mb-3">{t('search.accessLevel')}</h4>
        <div className="space-y-2">
          {[null, 1, 2, 3].map(level => (
            <label key={String(level)} className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
              <input type="radio" name="access" checked={accessLevel === level} onChange={() => setAccessLevel(level as AccessLevel | null)} className="accent-primary" />
              {level === null ? t('search.all') : level === 1 ? t('accessLevels.public') : level === 2 ? t('accessLevels.registered') : t('accessLevels.restricted')}
            </label>
          ))}
        </div>
      </div>

      {/* Region */}
      <div>
        <h4 className="font-semibold text-foreground text-sm mb-3">{t('search.sourceCenter')}</h4>
        <select value={sourceCenter} onChange={e => setSourceCenter(e.target.value)} className="w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground">
          <option value="">{t('search.allCenters')}</option>
          {archivalCenters.map(center => (
            <option key={center.code} value={center.code}>{t(`centers.${center.code}`)}</option>
          ))}
        </select>
      </div>

      {/* Region */}
      <div>
        <h4 className="font-semibold text-foreground text-sm mb-3">{t('search.region')}</h4>
        <select value={region} onChange={e => setRegion(e.target.value)} className="w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground">
          <option value="">{t('search.allRegions')}</option>
          {algerianWilayas.map(w => <option key={w} value={w}>{w}</option>)}
        </select>
      </div>

      {/* Category */}
      <div>
        <h4 className="font-semibold text-foreground text-sm mb-3">{t('search.category')}</h4>
        <select value={category} onChange={e => setCategory(e.target.value)} className="w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground">
          <option value="">{t('search.allCategories')}</option>
          {culturalCategories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
    </div>
  );

  return (
    <div className="container-app py-8">
      <h1 className="text-2xl font-bold text-foreground mb-6">{t('search.title')}</h1>

      {/* Search Bar */}
      <div className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            className="w-full rounded-lg border border-border bg-card ps-10 pe-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <button onClick={() => setFiltersOpen(!filtersOpen)} className="lg:hidden rounded-lg border border-border bg-card px-3 py-3 text-muted-foreground hover:bg-muted">
          {filtersOpen ? <X className="h-5 w-5" /> : <SlidersHorizontal className="h-5 w-5" />}
        </button>
      </div>

      <p className="text-xs text-muted-foreground mb-4">{t('search.federatedHint')}</p>

      <div className="flex gap-6">
        {/* Sidebar Filters - Desktop */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-20 rounded-lg border border-border bg-card p-5">
            <h3 className="font-bold text-foreground mb-4">{t('search.filters')}</h3>
            <FilterPanel />
          </div>
        </aside>

        {/* Mobile Filters */}
        {filtersOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-sm" onClick={() => setFiltersOpen(false)}>
            <div className="absolute top-16 start-0 end-0 bg-card border-b border-border p-6 shadow-card-hover max-h-[70vh] overflow-auto" onClick={e => e.stopPropagation()}>
              <FilterPanel />
            </div>
          </div>
        )}

        {/* Results */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted-foreground">{t('search.results', { count: results.length })}</span>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="rounded-md border border-border bg-card px-3 py-1.5 text-sm text-foreground">
              <option value="date">{t('search.byDate')}</option>
              <option value="newest">{t('search.newest')}</option>
            </select>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.map(item => (
              <div key={item.id} className="space-y-1">
                <ItemCard item={item} />
                <p className="px-1 text-[11px] text-muted-foreground">
                  {t('search.semanticMatch')}: {item.linkedAssets?.length ?? 0}
                </p>
              </div>
            ))}
          </div>
          {results.length === 0 && (
            <div className="py-20 text-center text-muted-foreground">
              <Search className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p>{t('search.noResults')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
