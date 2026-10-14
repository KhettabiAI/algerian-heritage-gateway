import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Send,
  ShieldCheck,
  MapPin,
  Clock,
  BookOpen,
  Image,
  User,
  CheckCircle2,
  Clock4,
  AlertCircle,
  Tag,
  Building,
} from 'lucide-react';
import {
  heritageCategories,
  algerianWilayas,
  historicalPeriods,
  type HeritageCategory,
} from '@/data/mockData';
import { useContributions } from '@/hooks/useContributions';
import { useToast } from '@/hooks/use-toast';

const ProposeHeritagePage = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const { contributions, addContribution } = useContributions();

  const [name, setName] = useState('');
  const [category, setCategory] = useState<HeritageCategory>('Patrimoine architectural');
  const [wilaya, setWilaya] = useState(algerianWilayas[0]);
  const [commune, setCommune] = useState('');
  const [historicalPeriod, setHistoricalPeriod] = useState(historicalPeriods[1].id);
  const [description, setDescription] = useState('');
  const [keywords, setKeywords] = useState('');
  const [sources, setSources] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [contributorName, setContributorName] = useState('');
  const [contributorEmail, setContributorEmail] = useState('');
  const [contributorRole, setContributorRole] = useState('citizen');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !description.trim() || !contributorName.trim()) {
      toast({
        title: t('propose.errorRequired'),
        variant: 'destructive',
      });
      return;
    }

    const periodObj = historicalPeriods.find(p => p.id === historicalPeriod);
    const parsedKeywords = keywords
      .split(/[,،]+/)
      .map(k => k.trim())
      .filter(Boolean);

    addContribution({
      name: name.trim(),
      category,
      wilaya,
      commune: commune.trim() || wilaya,
      historicalPeriod: periodObj ? t(periodObj.labelKey) : historicalPeriod,
      description: description.trim(),
      keywords: parsedKeywords.length ? parsedKeywords : [category, wilaya],
      sources: sources.trim() || 'توثيق ميداني مقدم من المساهم',
      photoUrl:
        photoUrl.trim() ||
        'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=800&h=600&fit=crop',
      contributorName: contributorName.trim(),
      contributorEmail: contributorEmail.trim(),
      contributorRole,
    });

    setSubmittedSuccess(true);
    toast({
      title: t('propose.successToastTitle'),
      description: t('propose.successToastDesc'),
    });

    // Reset form
    setName('');
    setDescription('');
    setCommune('');
    setKeywords('');
    setSources('');
    setPhotoUrl('');
  };

  return (
    <div className="container-app py-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary mb-3">
          <ShieldCheck className="h-4 w-4" />
          {t('propose.badge')}
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight mb-3">
          {t('propose.title')}
        </h1>
        <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
          {t('propose.subtitle')}
        </p>
      </div>

      {/* Startup & Library Doctrine Notice */}
      <div className="rounded-2xl border-2 border-primary/20 bg-primary/5 p-5 md:p-6 mb-10 flex flex-col sm:flex-row items-start gap-4 shadow-sm">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div className="space-y-1.5">
          <h2 className="font-bold text-foreground text-base">
            {t('propose.charterTitle')}
          </h2>
          <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
            {t('propose.charterText')}
          </p>
        </div>
      </div>

      {submittedSuccess && (
        <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-6 mb-8 text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="font-bold text-emerald-900 dark:text-emerald-200 text-lg">
            {t('propose.submittedTitle')}
          </h3>
          <p className="text-sm text-emerald-800 dark:text-emerald-300 max-w-lg mx-auto">
            {t('propose.submittedDesc')}
          </p>
          <button
            onClick={() => setSubmittedSuccess(false)}
            className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 underline mt-2"
          >
            {t('propose.submitAnother')}
          </button>
        </div>
      )}

      {/* Main Form */}
      <div className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-card mb-12">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nom du patrimoine */}
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-foreground mb-1.5">
                {t('propose.nameLabel')} <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder={t('propose.namePlaceholder')}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Type / Catégorie de patrimoine */}
            <div>
              <label className="block text-sm font-bold text-foreground mb-1.5">
                {t('propose.categoryLabel')} <span className="text-destructive">*</span>
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as HeritageCategory)}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:ring-2 focus:ring-primary/20"
              >
                {heritageCategories.map(cat => (
                  <option key={cat} value={cat}>
                    {t(`categories.${cat}`, cat)}
                  </option>
                ))}
              </select>
            </div>

            {/* Période historique */}
            <div>
              <label className="block text-sm font-bold text-foreground mb-1.5">
                {t('propose.periodLabel')}
              </label>
              <select
                value={historicalPeriod}
                onChange={e => setHistoricalPeriod(e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:ring-2 focus:ring-primary/20"
              >
                {historicalPeriods.map(p => (
                  <option key={p.id} value={p.id}>
                    {t(p.labelKey)} ({p.dateRange})
                  </option>
                ))}
              </select>
            </div>

            {/* Wilaya */}
            <div>
              <label className="block text-sm font-bold text-foreground mb-1.5 flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" />
                {t('propose.wilayaLabel')}
              </label>
              <select
                value={wilaya}
                onChange={e => setWilaya(e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:ring-2 focus:ring-primary/20"
              >
                {algerianWilayas.map(w => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>

            {/* Commune / Localisation */}
            <div>
              <label className="block text-sm font-bold text-foreground mb-1.5">
                {t('propose.communeLabel')}
              </label>
              <input
                type="text"
                value={commune}
                onChange={e => setCommune(e.target.value)}
                placeholder={t('propose.communePlaceholder')}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-foreground mb-1.5">
                {t('propose.descriptionLabel')} <span className="text-destructive">*</span>
              </label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder={t('propose.descriptionPlaceholder')}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Mots-clés */}
            <div>
              <label className="block text-sm font-bold text-foreground mb-1.5 flex items-center gap-1.5">
                <Tag className="h-4 w-4 text-primary" />
                {t('propose.keywordsLabel')}
              </label>
              <input
                type="text"
                value={keywords}
                onChange={e => setKeywords(e.target.value)}
                placeholder={t('propose.keywordsPlaceholder')}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Sources et Références (Bibliothéconomie) */}
            <div>
              <label className="block text-sm font-bold text-foreground mb-1.5 flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-primary" />
                {t('propose.sourcesLabel')}
              </label>
              <input
                type="text"
                value={sources}
                onChange={e => setSources(e.target.value)}
                placeholder={t('propose.sourcesPlaceholder')}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Photo URL */}
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-foreground mb-1.5 flex items-center gap-1.5">
                <Image className="h-4 w-4 text-primary" />
                {t('propose.photoLabel')}
              </label>
              <input
                type="url"
                value={photoUrl}
                onChange={e => setPhotoUrl(e.target.value)}
                placeholder={t('propose.photoPlaceholder')}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {/* Section Contributeur */}
          <div className="border-t border-border pt-6 mt-6">
            <h3 className="font-bold text-foreground text-sm mb-4 flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              {t('propose.contributorSection')}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  {t('propose.contributorName')} <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={contributorName}
                  onChange={e => setContributorName(e.target.value)}
                  placeholder={t('propose.contributorNamePlaceholder')}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  {t('propose.contributorEmail')}
                </label>
                <input
                  type="email"
                  value={contributorEmail}
                  onChange={e => setContributorEmail(e.target.value)}
                  placeholder="contact@exemple.dz"
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  {t('propose.contributorRole')}
                </label>
                <select
                  value={contributorRole}
                  onChange={e => setContributorRole(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground"
                >
                  <option value="student">{t('users.student')}</option>
                  <option value="researcher">{t('users.researcher')}</option>
                  <option value="citizen">{t('users.citizen')}</option>
                  <option value="tourguide">{t('users.tourist')}</option>
                  <option value="librarian">{t('users.librarian')}</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-all shadow-md hover:shadow-lg"
            >
              <Send className="h-4 w-4" />
              <span>{t('propose.submitBtn')}</span>
            </button>
          </div>
        </form>
      </div>

      {/* User's Pending Contributions List */}
      {contributions.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h3 className="font-bold text-foreground text-base flex items-center gap-2">
              <Clock4 className="h-4 w-4 text-amber-500" />
              {t('propose.myContributionsTitle')} ({contributions.length})
            </h3>
            <span className="text-xs text-muted-foreground">{t('propose.reviewUnderway')}</span>
          </div>

          <div className="space-y-3">
            {contributions.map(item => (
              <div
                key={item.id}
                className="rounded-xl border border-border bg-muted/30 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-foreground text-sm">{item.name}</h4>
                    <span className="rounded-md bg-primary/10 text-primary px-2 py-0.5 text-xs font-semibold">
                      {t(`categories.${item.category}`, item.category)}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {item.commune} ({item.wilaya}) • {item.historicalPeriod}
                  </p>
                  <p className="text-xs text-muted-foreground line-clamp-1">{item.description}</p>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200 px-3 py-1 text-xs font-semibold">
                    <Clock4 className="h-3.5 w-3.5 text-amber-600" />
                    {t('propose.statusPending')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProposeHeritagePage;
