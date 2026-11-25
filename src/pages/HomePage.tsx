import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import ItemCard from '@/components/ItemCard';
import { archiveItems, collections, archivalCenters } from '@/data/mockData';
import heroBg from '@/assets/hero-bg.jpg';

const HomePage = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const latestItems = archiveItems.slice(0, 8);
  const featuredCollections = collections.slice(0, 4);

  const architectureBlocks = [
    {
      title: t('sections.architectureLocal'),
      description: t('sections.architectureLocalDesc'),
    },
    {
      title: t('sections.architectureIntelligence'),
      description: t('sections.architectureIntelligenceDesc'),
    },
    {
      title: t('sections.architectureInterface'),
      description: t('sections.architectureInterfaceDesc'),
    },
  ];

  const stats = [
    { value: '12,400', label: t('stats.videoHours') },
    { value: '45,000', label: t('stats.photos') },
    { value: '8,200', label: t('stats.audioRecords') },
    { value: '3', label: t('stats.languages') },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary py-20 lg:py-28">
        <div className="absolute inset-0 opacity-10">
          <img src={heroBg} alt="" className="h-full w-full object-cover" width={1920} height={800} />
        </div>
        <div className="container-app relative z-10 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-3 leading-tight">
            {t('hero.title')}
          </h1>
          <p className="text-primary-foreground/70 text-lg mb-2 font-latin">{t('hero.subtitle')}</p>
          <p className="text-primary-foreground/80 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            {t('hero.description')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/search" className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground hover:bg-accent/90 transition-colors">
              <Search className="h-5 w-5" />
              {t('hero.exploreCTA')}
            </Link>
            <Link to="/access-request" className="inline-flex items-center gap-2 rounded-lg border-2 border-primary-foreground/30 px-6 py-3 font-semibold text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
              {t('hero.requestCTA')}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-card border-b border-border">
        <div className="container-app py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="animate-count-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="container-app py-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">{t('sections.featuredCollections')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredCollections.map((col) => (
            <Link key={col.id} to={`/collections`} className="group relative block h-48 overflow-hidden rounded-lg shadow-card hover:shadow-card-hover transition-all">
              <img src={col.imageUrl} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
              <div className="absolute bottom-0 p-4 w-full">
                <h3 className="text-primary-foreground font-bold text-base">{t(col.nameKey)}</h3>
                <p className="text-primary-foreground/70 text-xs mt-1">{col.itemCount.toLocaleString()} {t('sections.items')}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Additions */}
      <section className="container-app py-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">{t('sections.latestAdditions')}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {latestItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section className="container-app py-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">{t('sections.architectureTitle')}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {architectureBlocks.map((block) => (
            <article key={block.title} className="rounded-lg border border-border bg-card p-5 shadow-card">
              <h3 className="font-semibold text-foreground mb-2">{block.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{block.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Institutional Banner */}
      <section className="bg-primary/5 border-y border-border">
        <div className="container-app py-10 text-center">
          <p className="text-foreground font-medium text-lg mb-6">{t('sections.institutionalBanner')}</p>
          <p className="text-sm text-muted-foreground mb-3">{t('sections.regionalCenters')}</p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {archivalCenters.map(center => (
              <span key={center.code} className="rounded-full border border-border bg-card px-3 py-1 text-xs text-foreground">
                {t(`centers.${center.code}`)}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
