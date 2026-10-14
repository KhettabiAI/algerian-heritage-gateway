import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Star,
  PlusCircle,
  Sparkles,
  GraduationCap,
  Microscope,
  Compass,
  Users,
  Library,
  Landmark,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import ItemCard from '@/components/ItemCard';
import {
  archiveItems,
  heritageCategories,
  archivalCenters,
} from '@/data/mockData';
import { useFavorites } from '@/hooks/useFavorites';
import heroBg from '@/assets/hero-bg.jpg';

const HomePage = () => {
  const { t, i18n } = useTranslation();
  const { favoritesCount } = useFavorites();
  const isRTL = i18n.language === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const featuredItems = archiveItems.slice(0, 6);

  const categoryCards = [
    {
      category: 'Patrimoine architectural',
      titleKey: 'categories.Patrimoine architectural',
      count: '4,200',
      image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=600&h=400&fit=crop',
    },
    {
      category: 'Patrimoine archéologique',
      titleKey: 'categories.Patrimoine archéologique',
      count: '3,100',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&h=400&fit=crop',
    },
    {
      category: 'Patrimoine historique',
      titleKey: 'categories.Patrimoine historique',
      count: '5,400',
      image: 'https://images.unsplash.com/photo-1461360370896-922624d12a74?w=600&h=400&fit=crop',
    },
    {
      category: 'Patrimoine naturel',
      titleKey: 'categories.Patrimoine naturel',
      count: '1,600',
      image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&h=400&fit=crop',
    },
    {
      category: 'Patrimoine immatériel',
      titleKey: 'categories.Patrimoine immatériel',
      count: '2,800',
      image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&h=400&fit=crop',
    },
    {
      category: 'Artisanat et savoir-faire',
      titleKey: 'categories.Artisanat et savoir-faire',
      count: '1,950',
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&h=400&fit=crop',
    },
  ];

  const targetUsersPreview = [
    { icon: GraduationCap, label: t('about.usersStudentsTitle'), desc: t('about.usersStudentsRole') },
    { icon: Microscope, label: t('about.usersResearchersTitle'), desc: t('about.usersResearchersRole') },
    { icon: Compass, label: t('about.usersTouristsTitle'), desc: t('about.usersTouristsRole') },
    { icon: Users, label: t('about.usersCitizensTitle'), desc: t('about.usersCitizensRole') },
    { icon: Library, label: t('about.usersLibrariesTitle'), desc: t('about.usersLibrariesRole') },
    { icon: Landmark, label: t('about.usersMuseumsTitle'), desc: t('about.usersMuseumsRole') },
  ];

  const stats = [
    { value: '58', label: t('stats.wilayasCovered') },
    { value: '6', label: t('stats.mainCategories') },
    { value: '18,500+', label: t('stats.verifiedRecords') },
    { value: '100%', label: t('stats.documentedSources') },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary py-20 lg:py-28">
        <div className="absolute inset-0 opacity-15">
          <img src={heroBg} alt="" className="h-full w-full object-cover" width={1920} height={800} />
        </div>
        <div className="container-app relative z-10 text-center max-w-4xl mx-auto">
          {/* Startup UVP Pill */}
          <div className="inline-flex items-center gap-2 rounded-full bg-accent/20 border border-accent/30 px-4 py-1.5 text-xs font-semibold text-accent mb-6 backdrop-blur-md">
            <Sparkles className="h-4 w-4" />
            <span>{t('about.uvpTag')}: {t('about.uvpShortSentence')}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-primary-foreground mb-4 leading-tight tracking-tight">
            {t('hero.title')}
          </h1>

          <p className="text-primary-foreground/90 text-base md:text-xl font-medium max-w-2xl mx-auto mb-3 leading-relaxed">
            {t('about.uvpSentence')}
          </p>

          <p className="text-primary-foreground/75 text-sm md:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            {t('hero.description')}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/search"
              className="inline-flex items-center gap-2 rounded-2xl bg-accent px-6 py-3.5 font-bold text-accent-foreground hover:bg-accent/90 transition-all shadow-lg hover:scale-105"
            >
              <Search className="h-5 w-5" />
              <span>{t('hero.exploreCTA')}</span>
            </Link>

            <Link
              to="/propose"
              className="inline-flex items-center gap-2 rounded-2xl bg-card text-foreground px-6 py-3.5 font-bold hover:bg-card/90 transition-all shadow-md"
            >
              <PlusCircle className="h-5 w-5 text-primary" />
              <span>{t('hero.proposeCTA')}</span>
            </Link>

            <Link
              to="/favorites"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-primary-foreground/30 px-5 py-3.5 font-semibold text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
            >
              <Star className="h-4 w-4 text-amber-400 fill-current" />
              <span>{t('favorites.navLabel')} ({favoritesCount})</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-card border-y border-border">
        <div className="container-app py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="space-y-1">
                <div className="text-2xl md:text-4xl font-extrabold text-primary">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Catégories Officielles (Axe Bibliothéconomie) */}
      <section className="container-app">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-semibold">
              {t('sections.categoriesTag')}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mt-2">
              {t('sections.categoriesTitle')}
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              {t('sections.categoriesSubtitle')}
            </p>
          </div>

          <Link
            to="/search"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline self-start sm:self-auto"
          >
            <span>{t('sections.viewAllHeritage')}</span>
            <Arrow className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryCards.map(cat => (
            <Link
              key={cat.category}
              to={`/search?category=${encodeURIComponent(cat.category)}`}
              className="group relative block h-56 overflow-hidden rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              <img
                src={cat.image}
                alt={cat.category}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
              <div className="absolute bottom-0 p-5 w-full">
                <span className="rounded-md bg-accent/90 text-accent-foreground px-2 py-0.5 text-[11px] font-bold">
                  {cat.count} {t('sections.items')}
                </span>
                <h3 className="text-primary-foreground font-bold text-lg mt-1 group-hover:text-accent transition-colors">
                  {t(cat.titleKey)}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Heritage Items */}
      <section className="container-app">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-semibold">
              {t('sections.featuredTag')}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mt-2">
              {t('sections.latestAdditions')}
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              {t('sections.featuredSubtitle')}
            </p>
          </div>

          <Link
            to="/search"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline self-start sm:self-auto"
          >
            <span>{t('sections.viewAll')}</span>
            <Arrow className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredItems.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Pour qui est cette plateforme ? (Axe Startup A) */}
      <section className="container-app">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-12 shadow-card space-y-8">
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

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {targetUsersPreview.map((user, i) => {
              const Icon = user.icon;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-border/80 bg-background p-4 text-center space-y-2 hover:border-primary/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary mx-auto flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-bold text-foreground text-xs leading-snug">{user.label}</h4>
                  <p className="text-[11px] text-muted-foreground leading-tight line-clamp-2">{user.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-2">
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
            >
              <span>{t('about.learnMoreUsers')}</span>
              <Arrow className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Citizen Contribution + Verification Banner */}
      <section className="container-app">
        <div className="rounded-3xl bg-gradient-to-r from-primary/15 via-primary/5 to-accent/15 border-2 border-primary/20 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2 max-w-2xl text-center md:text-start">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 px-3 py-0.5 text-xs font-semibold text-primary">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t('propose.charterTitle')}
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-foreground">
              {t('about.ctaProposeTitle')}
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              {t('propose.charterText')}
            </p>
          </div>

          <Link
            to="/propose"
            className="inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-all shadow-md shrink-0"
          >
            <PlusCircle className="h-4 w-4" />
            <span>{t('hero.proposeCTA')}</span>
            <Arrow className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
