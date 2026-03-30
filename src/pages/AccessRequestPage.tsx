import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, CheckCircle } from 'lucide-react';

const AccessRequestPage = () => {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="container-app py-20 text-center">
        <CheckCircle className="h-16 w-16 text-success mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-foreground mb-2">{t('accessRequest.successMessage')}</h2>
      </div>
    );
  }

  return (
    <div className="container-app py-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground mb-2">{t('accessRequest.title')}</h1>
      <p className="text-muted-foreground mb-8">{t('accessRequest.description')}</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{t('accessRequest.fullName')} *</label>
          <input required className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{t('accessRequest.institution')} *</label>
          <input required className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{t('accessRequest.email')} *</label>
          <input required type="email" className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{t('accessRequest.userType')}</label>
          <select className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30">
            <option>{t('accessRequest.researcher')}</option>
            <option>{t('accessRequest.student')}</option>
            <option>{t('accessRequest.journalist')}</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{t('accessRequest.usageType')}</label>
          <select className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30">
            <option>{t('accessRequest.academicResearch')}</option>
            <option>{t('accessRequest.culturalProduction')}</option>
            <option>{t('accessRequest.mediaDocumentation')}</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{t('accessRequest.sensitivityLevel')}</label>
          <select className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30">
            <option>{t('accessRequest.lowSensitivity')}</option>
            <option>{t('accessRequest.mediumSensitivity')}</option>
            <option>{t('accessRequest.highSensitivity')}</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{t('accessRequest.purpose')} *</label>
          <textarea required rows={4} className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{t('accessRequest.requestedItems')}</label>
          <input className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>
        <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
          <input type="checkbox" required className="rounded accent-primary" />
          {t('accessRequest.acceptTerms')} *
        </label>
        <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
          <input type="checkbox" required className="rounded accent-primary" />
          {t('accessRequest.citationCommitment')} *
        </label>
        <button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
          <Send className="h-4 w-4" />
          {t('accessRequest.submit')}
        </button>
      </form>
    </div>
  );
};

export default AccessRequestPage;
