import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Star, Trash2, Search, ArrowRight, ArrowLeft } from 'lucide-react';
import ItemCard from '@/components/ItemCard';
import { archiveItems } from '@/data/mockData';
import { useFavorites } from '@/hooks/useFavorites';

const FavoritesPage = () => {
  const { t, i18n } = useTranslation();
  const { favorites, clearFavorites } = useFavorites();
  const isRTL = i18n.language === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const favoriteItems = useMemo(() => {
    return archiveItems.filter(item => favorites.includes(item.id));
  }, [favorites]);

  return (
    <div className="container-app py-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
              <Star className="h-4 w-4 fill-current" />
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-foreground">
              {t('favorites.pageTitle')}
            </h1>
          </div>
          <p className="text-muted-foreground text-sm">
            {t('favorites.pageSubtitle', { count: favoriteItems.length })}
          </p>
        </div>

        {favoriteItems.length > 0 && (
          <button
            onClick={clearFavorites}
            className="flex items-center gap-1.5 rounded-xl border border-destructive/30 px-3.5 py-2 text-xs font-semibold text-destructive hover:bg-destructive/10 transition-colors self-start sm:self-auto"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {t('favorites.clearAll')}
          </button>
        )}
      </div>

      {/* Grid or Empty state */}
      {favoriteItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {favoriteItems.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center rounded-3xl border border-dashed border-border bg-card/40 p-8 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 mx-auto flex items-center justify-center mb-4">
            <Star className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">
            {t('favorites.emptyTitle')}
          </h2>
          <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
            {t('favorites.emptyDescription')}
          </p>
          <Link
            to="/search"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors shadow-md"
          >
            <Search className="h-4 w-4" />
            <span>{t('favorites.exploreNow')}</span>
            <Arrow className="h-4 w-4 ms-1" />
          </Link>
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
