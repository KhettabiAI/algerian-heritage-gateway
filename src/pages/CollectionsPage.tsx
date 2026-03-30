import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { collections } from '@/data/mockData';

const CollectionsPage = () => {
  const { t } = useTranslation();

  return (
    <div className="container-app py-8">
      <h1 className="text-2xl font-bold text-foreground mb-8">{t('collections.title')}</h1>
      <p className="text-muted-foreground mb-6">{t('collections.subtitle')}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {collections.map((col) => (
          <Link key={col.id} to="/search" className="group relative block h-64 overflow-hidden rounded-lg shadow-card hover:shadow-card-hover transition-all">
            <img src={col.imageUrl} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
            <div className="absolute bottom-0 p-5 w-full">
              <h3 className="text-primary-foreground font-bold text-xl mb-2">{t(col.nameKey)}</h3>
              <div className="flex items-center gap-4 text-primary-foreground/80 text-sm">
                <span>{col.itemCount.toLocaleString()} {t('sections.items')}</span>
                <span>{col.publicPercent}% {t('sections.publicPercent')}</span>
              </div>
              <div className="mt-3 text-primary-foreground/80 text-xs">
                <p>{t('collections.centerCoverage')}: {col.centerCoverage.map(code => t(`centers.${code}`)).join('، ')}</p>
                <p className="mt-1">{t('collections.semanticLinkDensity')}: {Math.round(col.semanticLinkDensity * 100)}%</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CollectionsPage;
