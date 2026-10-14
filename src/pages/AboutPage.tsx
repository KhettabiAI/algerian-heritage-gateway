import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Microscope,
  Compass,
  Users,
  Library,
  Landmark,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  Briefcase,
  Building2,
  Layers,
  ArrowRight,
  ArrowLeft,
  FileCheck,
  Shield,
  Search,
} from 'lucide-react';

const AboutPage = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const targetUsers = [
    {
      icon: GraduationCap,
      title: t('about.usersStudentsTitle'),
      role: t('about.usersStudentsRole'),
      useCase: t('about.usersStudentsUseCase'),
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    },
    {
      icon: Microscope,
      title: t('about.usersResearchersTitle'),
      role: t('about.usersResearchersRole'),
      useCase: t('about.usersResearchersUseCase'),
      color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
    },
    {
      icon: Compass,
      title: t('about.usersTouristsTitle'),
      role: t('about.usersTouristsRole'),
      useCase: t('about.usersTouristsUseCase'),
      color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    },
    {
      icon: Users,
      title: t('about.usersCitizensTitle'),
      role: t('about.usersCitizensRole'),
      useCase: t('about.usersCitizensUseCase'),
      color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    },
    {
      icon: Library,
      title: t('about.usersLibrariesTitle'),
      role: t('about.usersLibrariesRole'),
      useCase: t('about.usersLibrariesUseCase'),
      color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    },
    {
      icon: Landmark,
      title: t('about.usersMuseumsTitle'),
      role: t('about.usersMuseumsRole'),
      useCase: t('about.usersMuseumsUseCase'),
      color: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
    },
  ];

  const partners = [
    {
      category: t('about.partnerLibraries'),
      description: t('about.partnerLibrariesDesc'),
      examples: ['المكتبة الوطنية الجزائرية (الحامة)', 'شبكة المكتبات الجامعية المركزية'],
    },
    {
      category: t('about.partnerMuseums'),
      description: t('about.partnerMuseumsDesc'),
      examples: ['المتحف الوطني للفنون الجميلة', 'متحف البارضو', 'متحف سيرتا الوطني', 'متحف أحمد زبانة'],
    },
    {
      category: t('about.partnerUniversities'),
      description: t('about.partnerUniversitiesDesc'),
      examples: ['مخابر أبحاث الآثار والتاريخ بجامعات الجزائر، وهران، قسنطينة، وتلمسان'],
    },
    {
      category: t('about.partnerDirections'),
      description: t('about.partnerDirectionsDesc'),
      examples: ['مديريات الثقافة والفنون للولايات', 'الديوان الوطني لتسيير الممتلكات الثقافية (OGEBC)'],
    },
    {
      category: t('about.partnerAssociations'),
      description: t('about.partnerAssociationsDesc'),
      examples: ['جمعيات حماية قصبة الجزائر', 'جمعية صحة سيدي الهواري بوهران', 'جمعيات قصور ميزاب'],
    },
    {
      category: t('about.partnerTourism'),
      description: t('about.partnerTourismDesc'),
      examples: ['الديوان الوطني للسياحة (ONT)', 'دواوين السياحة المحلية والنوادي الثقافية'],
    },
  ];

  const googleComparison = [
    {
      feature: t('about.compFeatureOrganization'),
      google: t('about.compGoogleOrg'),
      gateway: t('about.compGatewayOrg'),
    },
    {
      feature: t('about.compFeatureSources'),
      google: t('about.compGoogleSources'),
      gateway: t('about.compGatewaySources'),
    },
    {
      feature: t('about.compFeatureClassification'),
      google: t('about.compGoogleClass'),
      gateway: t('about.compGatewayClass'),
    },
    {
      feature: t('about.compFeatureAdministrative'),
      google: t('about.compGoogleAdmin'),
      gateway: t('about.compGatewayAdmin'),
    },
    {
      feature: t('about.compFeatureStandards'),
      google: t('about.compGoogleStandards'),
      gateway: t('about.compGatewayStandards'),
    },
  ];

  return (
    <div className="container-app py-10 max-w-6xl mx-auto space-y-16">
      {/* Hero / Pitch Banner */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold text-primary">
          <Sparkles className="h-4 w-4" />
          {t('about.badgePitch')}
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-foreground tracking-tight leading-tight">
          {t('about.mainTitle')}
        </h1>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
          {t('about.mainSubtitle')}
        </p>
      </div>

      {/* Proposition de Valeur (Value Proposition) */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary/95 to-primary/80 p-8 md:p-12 text-primary-foreground shadow-2xl">
        <div className="max-w-3xl space-y-4 relative z-10">
          <span className="rounded-md bg-accent px-3 py-1 text-xs font-bold text-accent-foreground uppercase tracking-wider">
            {t('about.uvpTag')}
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold leading-snug">
            « {t('about.uvpSentence')} »
          </h2>
          <p className="text-primary-foreground/80 text-sm md:text-base leading-relaxed">
            {t('about.uvpExplanation')}
          </p>
        </div>
      </section>

      {/* Problème & Solution */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Le Problème */}
        <div className="rounded-3xl border border-destructive/20 bg-destructive/5 p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
              <HelpCircle className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-foreground">{t('about.problemTitle')}</h3>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('about.problemDescription1')}
          </p>
          <ul className="space-y-2 text-xs md:text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <XCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
              <span>{t('about.problemBullet1')}</span>
            </li>
            <li className="flex items-start gap-2">
              <XCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
              <span>{t('about.problemBullet2')}</span>
            </li>
            <li className="flex items-start gap-2">
              <XCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
              <span>{t('about.problemBullet3')}</span>
            </li>
          </ul>
        </div>

        {/* La Solution */}
        <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/5 p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-foreground">{t('about.solutionTitle')}</h3>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('about.solutionDescription1')}
          </p>
          <ul className="space-y-2 text-xs md:text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>{t('about.solutionBullet1')}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>{t('about.solutionBullet2')}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>{t('about.solutionBullet3')}</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Pourquoi notre plateforme plutôt qu'une simple recherche Google ? */}
      <section className="rounded-3xl border border-border bg-card p-6 md:p-10 shadow-card space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">
            {t('about.comparisonTitle')}
          </h2>
          <p className="text-muted-foreground text-sm">
            {t('about.comparisonSubtitle')}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-start">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="py-3.5 px-4 font-bold text-foreground">{t('about.tableDimension')}</th>
                <th className="py-3.5 px-4 font-bold text-muted-foreground w-1/3">{t('about.tableGoogle')}</th>
                <th className="py-3.5 px-4 font-bold text-primary w-1/3 bg-primary/5">{t('about.tableGateway')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {googleComparison.map((row, i) => (
                <tr key={i} className="hover:bg-muted/20">
                  <td className="py-3.5 px-4 font-semibold text-foreground text-xs md:text-sm">{row.feature}</td>
                  <td className="py-3.5 px-4 text-muted-foreground text-xs leading-relaxed">{row.google}</td>
                  <td className="py-3.5 px-4 text-foreground font-medium text-xs leading-relaxed bg-primary/5">
                    {row.gateway}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Les Utilisateurs Cibles (Personas) */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {t('about.audiencesTag')}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">
            {t('about.audiencesTitle')}
          </h2>
          <p className="text-muted-foreground text-sm">
            {t('about.audiencesSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {targetUsers.map((user, i) => {
            const Icon = user.icon;
            return (
              <div
                key={i}
                className="rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${user.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-base">{user.title}</h3>
                    <p className="text-xs font-medium text-primary mt-0.5">{user.role}</p>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{user.useCase}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Modèle Économique (Business Model) */}
      <section className="rounded-3xl border border-border bg-card p-6 md:p-10 shadow-card space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-accent-foreground">
            {t('about.businessModelTag')}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">
            {t('about.businessModelTitle')}
          </h2>
          <p className="text-muted-foreground text-sm">
            {t('about.businessModelSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Version Gratuite */}
          <div className="rounded-2xl border-2 border-border bg-background p-6 md:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                {t('about.freeTierTitle')}
              </h3>
              <span className="rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-bold">
                {t('about.freePrice')}
              </span>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              {t('about.freeTierDesc')}
            </p>
            <ul className="space-y-2.5 pt-2 text-xs md:text-sm text-foreground">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>{t('about.freeFeature1')}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>{t('about.freeFeature2')}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>{t('about.freeFeature3')}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>{t('about.freeFeature4')}</span>
              </li>
            </ul>
          </div>

          {/* Services & Solutions Institutionnels */}
          <div className="rounded-2xl border-2 border-primary bg-primary/5 p-6 md:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                {t('about.proTierTitle')}
              </h3>
              <span className="rounded-full bg-primary text-primary-foreground px-3 py-1 text-xs font-bold">
                {t('about.proPrice')}
              </span>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              {t('about.proTierDesc')}
            </p>
            <ul className="space-y-2.5 pt-2 text-xs md:text-sm text-foreground">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>{t('about.proFeature1')}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>{t('about.proFeature2')}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>{t('about.proFeature3')}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>{t('about.proFeature4')}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Partenaires Potentiels */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {t('about.partnersTag')}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">
            {t('about.partnersTitle')}
          </h2>
          <p className="text-muted-foreground text-sm">
            {t('about.partnersSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border bg-card p-6 shadow-card space-y-3"
            >
              <h3 className="font-bold text-foreground text-base flex items-center gap-2">
                <Building2 className="h-4 w-4 text-primary shrink-0" />
                {partner.category}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {partner.description}
              </p>
              <div className="pt-2 border-t border-border">
                <span className="text-[11px] font-semibold text-foreground/80 block mb-1">
                  {t('about.partnerExamples')}:
                </span>
                <ul className="space-y-1 text-[11px] text-muted-foreground">
                  {partner.examples.map((ex, j) => (
                    <li key={j} className="truncate">• {ex}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contribution Citoyenne + Contrôle Scientifique */}
      <section className="rounded-3xl border border-border bg-gradient-to-r from-card via-card to-primary/5 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-card">
        <div className="space-y-2 max-w-xl text-center md:text-start">
          <h3 className="text-xl md:text-2xl font-bold text-foreground">
            {t('about.ctaProposeTitle')}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t('about.ctaProposeDesc')}
          </p>
        </div>
        <Link
          to="/propose"
          className="inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-all shadow-md shrink-0"
        >
          <span>{t('about.ctaProposeBtn')}</span>
          <Arrow className="h-4 w-4" />
        </Link>
      </section>

      {/* Cadre Juridique et Scientifique (Loi 98-04 & UNESCO) */}
      <section className="rounded-2xl border border-border bg-card p-6 text-xs text-muted-foreground space-y-3">
        <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
          <FileCheck className="h-4 w-4 text-primary" />
          {t('about.legalFrameworkTitle')}
        </h4>
        <p className="leading-relaxed">
          {t('about.legalFrameworkText')}
        </p>
      </section>
    </div>
  );
};

export default AboutPage;
