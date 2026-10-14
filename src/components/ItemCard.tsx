import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Star, MapPin, Clock, BookOpen } from 'lucide-react';
import AccessBadge from './AccessBadge';
import ContentTypeIcon from './ContentTypeIcon';
import type { ArchiveItem } from '@/data/mockData';
import { useFavorites } from '@/hooks/useFavorites';

interface ItemCardProps {
  item: ArchiveItem;
  variant?: 'grid' | 'featured';
}

const ItemCard = ({ item, variant = 'grid' }: ItemCardProps) => {
  const { t } = useTranslation();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(item.id);

  const handleStarClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(item.id);
  };

  if (variant === 'featured') {
    return (
      <Link
        to={`/item/${item.id}`}
        className="group relative block overflow-hidden rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300"
      >
        <div className="relative h-64">
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />

          {/* Top badges & Favorite */}
          <div className="absolute top-3 inset-x-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="rounded-full bg-primary/90 px-2.5 py-1 text-xs font-medium text-primary-foreground backdrop-blur-sm shadow-sm">
                {t(`categories.${item.category}`, item.category)}
              </span>
              <AccessBadge level={item.accessLevel} size="sm" />
            </div>

            <button
              onClick={handleStarClick}
              aria-label={favorite ? t('favorites.remove') : t('favorites.add')}
              className={`rounded-full p-2 transition-all backdrop-blur-md ${
                favorite
                  ? 'bg-amber-400 text-amber-950 shadow-md ring-2 ring-amber-300'
                  : 'bg-card/70 text-muted-foreground hover:bg-card hover:text-amber-500'
              }`}
            >
              <Star className={`h-4 w-4 ${favorite ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Bottom details */}
          <div className="absolute bottom-0 p-4 w-full">
            <h3 className="text-primary-foreground font-bold text-lg leading-tight mb-2 drop-shadow-sm">
              {item.title}
            </h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-primary-foreground/90">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {item.commune || item.wilaya}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-accent" />
                {item.historicalPeriod}
              </span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/item/${item.id}`}
      className="group relative flex flex-col rounded-xl bg-card border border-border shadow-card hover:shadow-card-hover hover:border-primary/40 transition-all duration-300 overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={item.thumbnailUrl}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute top-2 start-2 flex items-center gap-1.5">
          <span className="rounded-md bg-card/90 backdrop-blur-sm px-2 py-0.5 text-[11px] font-semibold text-primary shadow-sm border border-border/50">
            {t(`categories.${item.category}`, item.category)}
          </span>
        </div>

        {/* Favorite Button */}
        <div className="absolute top-2 end-2">
          <button
            onClick={handleStarClick}
            aria-label={favorite ? t('favorites.remove') : t('favorites.add')}
            className={`rounded-full p-2 transition-all shadow-sm backdrop-blur-sm ${
              favorite
                ? 'bg-amber-400 text-amber-950 ring-2 ring-amber-300'
                : 'bg-card/85 text-muted-foreground hover:bg-card hover:text-amber-500'
            }`}
          >
            <Star className={`h-4 w-4 ${favorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="absolute bottom-2 start-2">
          <AccessBadge level={item.accessLevel} size="sm" />
        </div>
        <div className="absolute bottom-2 end-2 rounded-full bg-card/90 backdrop-blur-sm p-1.5 shadow-sm">
          <ContentTypeIcon type={item.contentType} className="h-3.5 w-3.5 text-foreground" />
        </div>
      </div>

      <div className="flex flex-col flex-1 p-3.5">
        <h3 className="font-semibold text-card-foreground text-sm leading-snug line-clamp-2 mb-2 group-hover:text-primary transition-colors">
          {item.title}
        </h3>

        <div className="mt-auto space-y-1.5 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="truncate">{item.commune ? `${item.commune} (${item.wilaya})` : item.wilaya}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-secondary shrink-0" />
            <span className="truncate">{item.historicalPeriod}</span>
          </div>

          {item.sources && item.sources.length > 0 && (
            <div className="flex items-center gap-1.5 pt-1 text-[11px] text-primary/80 font-medium">
              <BookOpen className="h-3.5 w-3.5 shrink-0" />
              <span>{item.sources[0].publisherOrInstitution}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ItemCard;
