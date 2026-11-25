import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import AccessBadge from './AccessBadge';
import ContentTypeIcon from './ContentTypeIcon';
import type { ArchiveItem } from '@/data/mockData';

interface ItemCardProps {
  item: ArchiveItem;
  variant?: 'grid' | 'featured';
}

const ItemCard = ({ item, variant = 'grid' }: ItemCardProps) => {
  const { t } = useTranslation();

  if (variant === 'featured') {
    return (
      <Link to={`/item/${item.id}`} className="group relative block overflow-hidden rounded-lg shadow-card hover:shadow-card-hover transition-all duration-300">
        <div className="relative h-56">
          <img src={item.thumbnailUrl} alt={item.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
          <div className="absolute bottom-0 p-4 w-full">
            <div className="flex items-center gap-2 mb-2">
              <ContentTypeIcon type={item.contentType} className="h-4 w-4" />
              <AccessBadge level={item.accessLevel} size="sm" />
            </div>
            <h3 className="text-primary-foreground font-bold text-lg leading-tight">{item.title}</h3>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/item/${item.id}`} className="group block rounded-lg bg-card shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden">
      <div className="relative">
        <img
          src={item.thumbnailUrl}
          alt={item.title}
          className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${item.contentType === 'video' ? 'aspect-video' : 'aspect-square'}`}
        />
        <div className="absolute top-2 start-2">
          <AccessBadge level={item.accessLevel} size="sm" />
        </div>
        <div className="absolute top-2 end-2 rounded-full bg-card/90 p-1.5">
          <ContentTypeIcon type={item.contentType} className="h-4 w-4" />
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-card-foreground text-sm leading-tight line-clamp-2 mb-1">{item.title}</h3>
        <p className="text-muted-foreground text-xs">{item.date} • {item.location}</p>
      </div>
    </Link>
  );
};

export default ItemCard;
