import { useTranslation } from 'react-i18next';
import { Lock } from 'lucide-react';
import type { AccessLevel } from '@/data/mockData';

interface AccessBadgeProps {
  level: AccessLevel;
  size?: 'sm' | 'md';
}

const AccessBadge = ({ level, size = 'md' }: AccessBadgeProps) => {
  const { t } = useTranslation();

  const config = {
    1: { label: t('accessLevels.public'), className: 'bg-success text-success-foreground' },
    2: { label: t('accessLevels.registered'), className: 'bg-warning text-warning-foreground' },
    3: { label: t('accessLevels.restricted'), className: 'bg-danger text-danger-foreground' },
  };

  const { label, className } = config[level];
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1';

  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium ${className} ${sizeClass}`}>
      {level === 3 && <Lock className="h-3 w-3" />}
      {label}
    </span>
  );
};

export default AccessBadge;
