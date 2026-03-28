import { Video, Music, Camera, FileText, Type } from 'lucide-react';
import type { ContentType } from '@/data/mockData';

interface ContentTypeIconProps {
  type: ContentType;
  className?: string;
}

const iconMap: Record<ContentType, { icon: typeof Video; color: string }> = {
  video: { icon: Video, color: 'text-secondary' },
  audio: { icon: Music, color: 'text-accent' },
  image: { icon: Camera, color: 'text-success' },
  pdf: { icon: FileText, color: 'text-danger' },
  text: { icon: Type, color: 'text-muted-foreground' },
};

const ContentTypeIcon = ({ type, className = 'h-4 w-4' }: ContentTypeIconProps) => {
  const { icon: Icon, color } = iconMap[type];
  return <Icon className={`${color} ${className}`} />;
};

export default ContentTypeIcon;
