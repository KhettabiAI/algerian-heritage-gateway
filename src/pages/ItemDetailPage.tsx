import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Lock,
  Play,
  Download,
  Star,
  MapPin,
  Clock,
  BookOpen,
  CheckCircle2,
  Share2,
  Copy,
  Tag,
  Building,
  Layers,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import AccessBadge from '@/components/AccessBadge';
import ContentTypeIcon from '@/components/ContentTypeIcon';
import { archiveItems } from '@/data/mockData';
import { useFavorites } from '@/hooks/useFavorites';
import { useToast } from '@/hooks/use-toast';

const ItemDetailPage = () => {
  const { id } = useParams();
  const { t } = useTranslation();
  const { toast } = useToast();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [showArchivalDetails, setShowArchivalDetails] = useState(false);
  const [copiedCitation, setCopiedCitation] = useState(false);

  const item = archiveItems.find(i => i.id === id);

  if (!item) {
    return (
      <div className="container-app py-20 text-center">
        <p className="text-muted-foreground text-lg">{t('item.notFound')}</p>
        <Link to="/search" className="text-primary hover:underline mt-2 inline-block">
          {t('nav.search')}
        </Link>
      </div>
    );
  }

  const favorite = isFavorite(item.id);
  const isRestricted = item.accessLevel >= 2;

  const handleToggleFavorite = () => {
    toggleFavorite(item.id);
    toast({
      title: favorite ? t('favorites.removedToast') : t('favorites.addedToast'),
      description: item.title,
    });
  };

  const handleCopyCitation = () => {
    const citation =
      item.isoCitation?.formatted ||
      `${item.title}. ${item.sources?.[0]?.title || ''}. ${item.wilaya}, ${item.historicalPeriod}.`;
    navigator.clipboard.writeText(citation);
    setCopiedCitation(true);
    setTimeout(() => setCopiedCitation(false), 2500);
    toast({
      title: t('item.citationCopied'),
      description: citation,
    });
  };

  const relatedItems = (item.linkedAssets ?? [])
    .map(link => archiveItems.find(candidate => candidate.id === link.targetItemId))
    .filter((candidate): candidate is NonNullable<typeof candidate> => Boolean(candidate))
    .slice(0, 3);

  const fallbackRelatedItems = archiveItems
    .filter(candidate => candidate.id !== item.id && candidate.category === item.category)
    .slice(0, 3);

  const visibleRelatedItems = relatedItems.length > 0 ? relatedItems : fallbackRelatedItems;

  const ContentPlayer = () => {
    if (isRestricted) {
      return (
        <div className="relative rounded-2xl overflow-hidden border border-border shadow-md">
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            className="w-full aspect-video object-cover blur-sm scale-105"
          />
          <div className="absolute inset-0 bg-foreground/60 flex flex-col items-center justify-center text-center p-6 backdrop-blur-xs">
            <Lock className="h-12 w-12 text-primary-foreground mb-4" />
            <p className="text-primary-foreground font-semibold text-lg mb-2">
              {t('item.restrictedMessage')} {item.accessLevel === 2 ? t('item.loginRequired') : t('item.requestRequired')}
            </p>
            <div className="flex gap-3 mt-4">
              {item.accessLevel === 2 && (
                <button className="rounded-lg bg-primary px-4 py-2 text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                  {t('item.loginBtn')}
                </button>
              )}
              <Link
                to="/access-request"
                className="rounded-lg bg-accent px-4 py-2 text-accent-foreground text-sm font-medium hover:bg-accent/90 transition-colors"
              >
                {t('item.requestBtn')}
              </Link>
            </div>
          </div>
        </div>
      );
    }

    switch (item.contentType) {
      case 'video':
        return (
          <div className="relative rounded-2xl overflow-hidden bg-foreground/5 aspect-video flex items-center justify-center border border-border shadow-md group">
            <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/30 transition-colors">
              <button className="rounded-full bg-primary/95 p-5 text-primary-foreground shadow-xl hover:scale-110 transition-transform">
                <Play className="h-8 w-8 ms-0.5" />
              </button>
            </div>
          </div>
        );
      case 'audio':
        return (
          <div className="rounded-2xl bg-card border border-border p-8 shadow-md">
            <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                className="w-32 h-32 rounded-xl object-cover shadow-sm shrink-0"
              />
              <div className="space-y-2 text-center sm:text-start">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {t('contentTypes.audio')}
                </span>
                <h4 className="font-bold text-foreground text-base">{item.title}</h4>
                <p className="text-xs text-muted-foreground">{item.historicalPeriod}</p>
              </div>
            </div>
            <div className="h-16 bg-muted rounded-xl flex items-center justify-center px-4">
              <div className="flex items-center gap-1.5 w-full justify-center">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-1 bg-primary/80 rounded-full transition-all"
                    style={{ height: `${Math.sin(i * 0.4) * 18 + 22}px` }}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between mt-4">
              <button className="rounded-full bg-primary p-3 text-primary-foreground hover:bg-primary/90 transition-colors">
                <Play className="h-5 w-5 ms-0.5" />
              </button>
              <span className="text-xs font-mono text-muted-foreground">00:00 / 04:12</span>
            </div>
          </div>
        );
      case 'image':
      default:
        return (
          <div className="rounded-2xl overflow-hidden border border-border shadow-md bg-muted flex items-center justify-center">
            <img
              src={item.thumbnailUrl}
              alt={item.title}
              className="w-full max-h-[580px] object-cover"
            />
          </div>
        );
    }
  };

  return (
    <div className="container-app py-8 max-w-7xl mx-auto">
      {/* Top Header & Breadcrumb */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border pb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="rounded-md bg-primary/10 text-primary px-3 py-1 text-xs font-semibold">
              {t(`categories.${item.category}`, item.category)}
            </span>
            <span className="rounded-md bg-muted text-muted-foreground px-2.5 py-1 text-xs font-medium flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {item.commune} ({item.wilaya})
            </span>
            <span className="rounded-md bg-muted text-muted-foreground px-2.5 py-1 text-xs font-medium flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {item.historicalPeriod}
            </span>
            <AccessBadge level={item.accessLevel} size="sm" />
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-foreground leading-tight">
            {item.title}
          </h1>
        </div>

        {/* Action Buttons: Favorite & Citation */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={handleToggleFavorite}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all shadow-sm ${
              favorite
                ? 'bg-amber-400 text-amber-950 ring-2 ring-amber-300'
                : 'bg-card border border-border text-foreground hover:bg-muted'
            }`}
          >
            <Star className={`h-4 w-4 ${favorite ? 'fill-current' : ''}`} />
            <span>{favorite ? t('favorites.isFavorite') : t('favorites.addToFavorites')}</span>
          </button>

          <button
            onClick={handleCopyCitation}
            className="flex items-center gap-2 rounded-xl bg-card border border-border px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-muted transition-colors shadow-sm"
          >
            <Copy className="h-4 w-4 text-primary" />
            <span>{copiedCitation ? t('item.copied') : t('item.cite')}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content Column */}
        <div className="flex-1 lg:w-[68%] space-y-8">
          <ContentPlayer />

          {/* Photos Gallery if available */}
          {item.photos && item.photos.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <h3 className="font-bold text-foreground text-base mb-4 flex items-center gap-2">
                📸 {t('item.photoGallery')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {item.photos.map((photo, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      className="w-full h-48 object-cover rounded-xl border border-border"
                    />
                    <p className="text-xs text-muted-foreground font-medium">{photo.caption}</p>
                    {photo.credit && (
                      <p className="text-[11px] text-muted-foreground/70">
                        {t('item.photoCredit')}: {photo.credit}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notice Documentaire Structurée (Bibliothéconomie) */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card space-y-6">
            <div className="border-b border-border pb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                  📋 {t('item.documentaryCardTitle')}
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {t('item.documentaryCardSubtitle')}
                </p>
              </div>
              <span className="rounded-full bg-primary/10 text-primary text-xs font-semibold px-3 py-1">
                {t('item.ficheStandard')}
              </span>
            </div>

            {/* Grid of Documentary Metadata */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl bg-muted/40 p-3.5 border border-border/60">
                <span className="text-xs text-muted-foreground block mb-1 font-medium">
                  {t('item.nameLabel')}
                </span>
                <p className="font-semibold text-foreground">{item.title}</p>
              </div>

              <div className="rounded-xl bg-muted/40 p-3.5 border border-border/60">
                <span className="text-xs text-muted-foreground block mb-1 font-medium">
                  {t('item.categoryLabel')}
                </span>
                <p className="font-semibold text-primary">{t(`categories.${item.category}`, item.category)}</p>
              </div>

              <div className="rounded-xl bg-muted/40 p-3.5 border border-border/60">
                <span className="text-xs text-muted-foreground block mb-1 font-medium">
                  {t('item.wilayaCommuneLabel')}
                </span>
                <p className="font-semibold text-foreground">{item.commune} — ولاية {item.wilaya}</p>
              </div>

              <div className="rounded-xl bg-muted/40 p-3.5 border border-border/60">
                <span className="text-xs text-muted-foreground block mb-1 font-medium">
                  {t('item.periodLabel')}
                </span>
                <p className="font-semibold text-foreground">{item.historicalPeriod}</p>
              </div>

              <div className="rounded-xl bg-muted/40 p-3.5 border border-border/60 md:col-span-2">
                <span className="text-xs text-muted-foreground block mb-1 font-medium">
                  {t('item.locationLabel')}
                </span>
                <p className="font-medium text-foreground">{item.location}</p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-sm font-bold text-foreground mb-2">{t('item.descriptionLabel')}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </div>

            {/* Mots-clés documentaires */}
            <div>
              <h3 className="text-sm font-bold text-foreground mb-2 flex items-center gap-1.5">
                <Tag className="h-4 w-4 text-primary" />
                {t('item.keywordsLabel')}
              </h3>
              <div className="flex flex-wrap gap-2">
                {item.keywords.map(keyword => (
                  <Link
                    key={keyword}
                    to={`/search?q=${encodeURIComponent(keyword)}`}
                    className="rounded-lg bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-medium text-primary hover:bg-primary/20 transition-colors"
                  >
                    #{keyword}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sources et Références Bibliographiques (Bibliothéconomie Axe D) */}
          <div className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between border-b border-primary/20 pb-3">
              <h3 className="font-bold text-foreground text-lg flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                {t('item.sourcesSectionTitle')}
              </h3>
              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-0.5 rounded-full">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t('item.sourcesVerifiedBadge')}
              </span>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              {t('item.sourcesBibliotechNote')}
            </p>

            <div className="space-y-3 pt-1">
              {item.sources && item.sources.length > 0 ? (
                item.sources.map((src, index) => (
                  <div
                    key={index}
                    className="rounded-xl bg-card border border-border p-4 space-y-1.5 shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-sm text-foreground">{src.title}</h4>
                      <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground uppercase shrink-0">
                        {t(`sourceTypes.${src.sourceType}`, src.sourceType)}
                      </span>
                    </div>

                    {src.author && (
                      <p className="text-xs text-muted-foreground">
                        <span className="font-medium text-foreground">{t('item.author')}:</span> {src.author}{' '}
                        {src.year ? `(${src.year})` : ''}
                      </p>
                    )}

                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">{t('item.institutionPublisher')}:</span>{' '}
                      {src.publisherOrInstitution}
                    </p>

                    {src.citation && (
                      <div className="mt-2 rounded-lg bg-muted/50 p-2.5 text-xs text-foreground/90 font-mono text-[11px] leading-relaxed">
                        {src.citation}
                      </div>
                    )}

                    {src.url && (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-1 font-medium"
                      >
                        {t('item.viewExternalSource')} →
                      </a>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">{t('item.noExplicitSources')}</p>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <aside className="lg:w-[32%] space-y-6">
          {/* Institution Source */}
          {item.institutional && (
            <div className="rounded-2xl border border-border bg-card p-5 shadow-card space-y-3">
              <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                <Building className="h-4 w-4 text-primary" />
                {t('item.sourceInstitution')}
              </h3>
              <div className="rounded-xl bg-muted/40 p-3 border border-border/50">
                <p className="text-sm font-semibold text-foreground">
                  {item.institutional.sourceInstitution.name}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {t(`centers.${item.institutional.sourceInstitution.code}`)}
                </p>
              </div>

              <div className="text-xs text-muted-foreground space-y-1 pt-1">
                <div className="flex justify-between">
                  <span>{t('item.providerCatalogId')}:</span>
                  <span className="font-mono font-medium text-foreground">
                    {item.institutional.providerCatalogId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{t('item.usageTerms')}:</span>
                  <span className="text-foreground text-end">{item.rightsStatement}</span>
                </div>
              </div>
            </div>
          )}

          {/* Quick Request Button */}
          <Link
            to="/access-request"
            className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors text-sm shadow-md"
          >
            <Download className="h-4 w-4" />
            {t('item.requestOriginal')}
          </Link>

          {/* Professional Archival Standards Toggle (ISAD(G) / Dublin Core / Ontology) */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <button
              onClick={() => setShowArchivalDetails(!showArchivalDetails)}
              className="w-full flex items-center justify-between font-bold text-foreground text-sm"
            >
              <span className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-primary" />
                {t('item.archivalStandardsTitle')}
              </span>
              {showArchivalDetails ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {showArchivalDetails && (
              <div className="mt-4 pt-4 border-t border-border space-y-4 text-xs">
                {item.isadg && (
                  <div>
                    <h4 className="font-bold text-foreground mb-1.5">{t('item.isadg')}</h4>
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">{t('item.isadgReferenceCode')}:</span>{' '}
                      {item.isadg.referenceCode}
                    </p>
                    <p className="text-muted-foreground mt-1">{item.isadg.scopeAndContent}</p>
                  </div>
                )}

                {item.dublinCore && (
                  <div className="pt-2 border-t border-border">
                    <h4 className="font-bold text-foreground mb-1.5">{t('item.dublinCore')}</h4>
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Format:</span> {item.dublinCore.format}
                    </p>
                    <p className="text-muted-foreground mt-1">
                      <span className="font-medium text-foreground">Spatial:</span>{' '}
                      {item.dublinCore.coverageSpatial.join(', ')}
                    </p>
                  </div>
                )}

                {item.isoCitation && (
                  <div className="pt-2 border-t border-border">
                    <h4 className="font-bold text-foreground mb-1">{t('item.citation')}</h4>
                    <p className="text-muted-foreground font-mono text-[11px] leading-relaxed">
                      {item.isoCitation.formatted}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Related Items */}
          {visibleRelatedItems.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <h3 className="font-bold text-foreground text-sm mb-3">🔗 {t('item.relatedItems')}</h3>
              <div className="space-y-3">
                {visibleRelatedItems.map(ri => (
                  <Link
                    key={ri.id}
                    to={`/item/${ri.id}`}
                    className="flex gap-3 rounded-xl p-2 hover:bg-muted transition-colors"
                  >
                    <img
                      src={ri.thumbnailUrl}
                      alt={ri.title}
                      className="h-14 w-14 rounded-lg object-cover shrink-0 border border-border"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground line-clamp-2 leading-snug">
                        {ri.title}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-1">
                        {ri.commune || ri.wilaya} • {ri.historicalPeriod}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};

export default ItemDetailPage;
