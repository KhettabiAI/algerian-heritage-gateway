import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Lock, Play, Download, ArrowRight } from 'lucide-react';
import AccessBadge from '@/components/AccessBadge';
import ContentTypeIcon from '@/components/ContentTypeIcon';
import ItemCard from '@/components/ItemCard';
import { archiveItems } from '@/data/mockData';

const ItemDetailPage = () => {
  const { id } = useParams();
  const { t } = useTranslation();
  const item = archiveItems.find(i => i.id === id);

  if (!item) {
    return (
      <div className="container-app py-20 text-center">
        <p className="text-muted-foreground text-lg">العنصر غير موجود</p>
        <Link to="/search" className="text-secondary hover:underline mt-2 inline-block">{t('nav.search')}</Link>
      </div>
    );
  }

  const isRestricted = item.accessLevel >= 2;
  const relatedItems = archiveItems.filter(i => i.id !== item.id && i.category === item.category).slice(0, 3);

  const ContentPlayer = () => {
    if (isRestricted) {
      return (
        <div className="relative rounded-lg overflow-hidden">
          <img src={item.thumbnailUrl} alt={item.title} className="w-full aspect-video object-cover blur-sm scale-105" />
          <div className="absolute inset-0 bg-foreground/60 flex flex-col items-center justify-center text-center p-6">
            <Lock className="h-12 w-12 text-primary-foreground mb-4" />
            <p className="text-primary-foreground font-semibold text-lg mb-2">
              {t('item.restrictedMessage')} {item.accessLevel === 2 ? t('item.loginRequired') : t('item.requestRequired')}
            </p>
            <div className="flex gap-3 mt-4">
              {item.accessLevel === 2 && (
                <button className="rounded-lg bg-primary px-4 py-2 text-primary-foreground text-sm font-medium hover:bg-primary/90">{t('item.loginBtn')}</button>
              )}
              <Link to="/access-request" className="rounded-lg bg-accent px-4 py-2 text-accent-foreground text-sm font-medium hover:bg-accent/90">{t('item.requestBtn')}</Link>
            </div>
          </div>
        </div>
      );
    }

    switch (item.contentType) {
      case 'video':
        return (
          <div className="relative rounded-lg overflow-hidden bg-foreground/5 aspect-video flex items-center justify-center">
            <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="rounded-full bg-primary/90 p-4 text-primary-foreground hover:bg-primary transition-colors">
                <Play className="h-8 w-8" />
              </button>
            </div>
          </div>
        );
      case 'audio':
        return (
          <div className="rounded-lg bg-card border border-border p-8">
            <img src={item.thumbnailUrl} alt={item.title} className="w-32 h-32 rounded-lg object-cover mx-auto mb-6" />
            <div className="h-16 bg-muted rounded-lg flex items-center justify-center">
              <div className="flex items-center gap-1">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div key={i} className="w-1 bg-secondary rounded-full" style={{ height: `${Math.random() * 40 + 8}px` }} />
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between mt-4">
              <button className="rounded-full bg-primary p-3 text-primary-foreground hover:bg-primary/90">
                <Play className="h-5 w-5" />
              </button>
              <span className="text-sm text-muted-foreground">00:00 / 03:45</span>
            </div>
          </div>
        );
      case 'image':
        return <img src={item.thumbnailUrl} alt={item.title} className="w-full rounded-lg object-contain max-h-[500px]" />;
      case 'pdf':
        return (
          <div className="rounded-lg bg-card border border-border p-8 text-center">
            <img src={item.thumbnailUrl} alt={item.title} className="w-full max-h-[400px] object-cover rounded-lg mb-4" />
            <p className="text-muted-foreground text-sm">عارض PDF — عرض توضيحي</p>
          </div>
        );
      default:
        return (
          <div className="rounded-lg bg-card border border-border p-8">
            <p className="text-foreground leading-relaxed text-lg">{item.description}</p>
          </div>
        );
    }
  };

  return (
    <div className="container-app py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Content */}
        <div className="flex-1 lg:w-[70%]">
          <ContentPlayer />
          <div className="mt-4">
            <h1 className="text-2xl font-bold text-foreground">{item.title}</h1>
            <p className="text-muted-foreground mt-2 leading-relaxed">{item.description}</p>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:w-[30%] space-y-6">
          {/* Metadata */}
          <div className="rounded-lg border border-border bg-card p-5">
            <h3 className="font-bold text-foreground text-sm mb-4">📋 {t('item.metadata')}</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">{t('item.type')}</dt><dd className="flex items-center gap-1"><ContentTypeIcon type={item.contentType} />{t(`contentTypes.${item.contentType}`)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">{t('item.date')}</dt><dd>{item.date}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">{t('item.region')}</dt><dd>{item.location}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">{t('item.category')}</dt><dd>{item.category}</dd></div>
              <div><dt className="text-muted-foreground mb-1">{t('item.keywords')}</dt><dd className="flex flex-wrap gap-1">{item.keywords.map(k => <span key={k} className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{k}</span>)}</dd></div>
              <div>
                <dt className="text-muted-foreground mb-1">{t('item.thesaurusLinks')}</dt>
                <dd className="space-y-2">
                  {item.semanticMetadata.thesaurusLinks.map(link => (
                    <a
                      key={`${link.uri}-${link.term}`}
                      href={link.uri}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-start justify-between gap-2 rounded-md border border-border bg-muted/30 px-2 py-1.5 hover:bg-muted"
                    >
                      <span className="text-foreground">{link.term}</span>
                      <span className="text-xs text-muted-foreground shrink-0">{link.source}</span>
                    </a>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground mb-1">{t('item.indexingTerms')}</dt>
                <dd className="flex flex-wrap gap-1">
                  {item.semanticMetadata.indexingTerms.map(term => (
                    <span key={term} className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">{term}</span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground mb-1">{t('item.heritageDepthAxes')}</dt>
                <dd className="flex flex-wrap gap-1">
                  {item.semanticMetadata.heritageDepthAxes.map(axis => (
                    <span key={axis} className="rounded-full bg-accent/20 px-2 py-0.5 text-xs text-accent-foreground">{axis}</span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground mb-1">{t('item.semanticNormalizationNote')}</dt>
                <dd className="text-muted-foreground leading-relaxed">{item.semanticMetadata.semanticNormalizationNote}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground mb-1">{t('item.inquiryPrompts')}</dt>
                <dd className="space-y-1">
                  {item.semanticMetadata.inquiryPrompts.map(prompt => (
                    <p key={prompt} className="rounded-md bg-muted/40 px-2 py-1 text-xs text-foreground">{prompt}</p>
                  ))}
                </dd>
              </div>
            </dl>
            <div className="mt-3"><AccessBadge level={item.accessLevel} /></div>
          </div>

          {/* Usage Terms */}
          <div className="rounded-lg border border-border bg-card p-5">
            <h3 className="font-bold text-foreground text-sm mb-2">🔐 {t('item.usageTerms')}</h3>
            <p className="text-sm text-muted-foreground">{item.rightsStatement}</p>
          </div>

          {/* Request Original */}
          <Link to="/access-request" className="flex items-center justify-center gap-2 rounded-lg border-2 border-primary bg-primary/5 px-4 py-3 font-medium text-primary hover:bg-primary/10 transition-colors text-sm">
            <Download className="h-4 w-4" />
            {t('item.requestOriginal')}
          </Link>

          {/* Related Items */}
          {relatedItems.length > 0 && (
            <div>
              <h3 className="font-bold text-foreground text-sm mb-3">🔗 {t('item.relatedItems')}</h3>
              <div className="space-y-3">
                {relatedItems.map(ri => (
                  <Link key={ri.id} to={`/item/${ri.id}`} className="flex gap-3 rounded-lg p-2 hover:bg-muted transition-colors">
                    <img src={ri.thumbnailUrl} alt={ri.title} className="h-14 w-14 rounded-md object-cover shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground line-clamp-2">{ri.title}</p>
                      <p className="text-xs text-muted-foreground">{ri.date}</p>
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
