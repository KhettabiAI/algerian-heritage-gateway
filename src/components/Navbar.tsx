import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe, LogIn, Star, PlusCircle } from 'lucide-react';
import { languages, getDirection } from '@/i18n';
import { useFavorites } from '@/hooks/useFavorites';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { favoritesCount } = useFavorites();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/search', label: t('nav.search') },
    { to: '/collections', label: t('nav.collections') },
    { to: '/about', label: t('nav.about') },
    { to: '/access-request', label: t('nav.accessRequest') },
  ];

  const changeLang = (code: string) => {
    i18n.changeLanguage(code);
    document.documentElement.dir = getDirection(code);
    document.documentElement.lang = code;
    setLangOpen(false);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 h-16 border-b border-border bg-card/95 backdrop-blur-md shadow-xs">
      <div className="container-app flex h-full items-center justify-between">
        {/* Logo & Platform Name */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <span className="font-bold text-base">أ</span>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-foreground text-sm tracking-tight leading-none">
              {t('nav.shortPlatformName')}
            </span>
            <span className="text-[10px] text-muted-foreground hidden md:inline leading-tight mt-0.5">
              {t('nav.tagline')}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                isActive(link.to)
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions & Utilities */}
        <div className="flex items-center gap-2">
          {/* Favorites Pill */}
          <Link
            to="/favorites"
            className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-all ${
              isActive('/favorites')
                ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 ring-1 ring-amber-400'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
            title={t('favorites.navLabel')}
          >
            <Star
              className={`h-4 w-4 ${
                favoritesCount > 0 ? 'text-amber-500 fill-amber-500' : 'text-muted-foreground'
              }`}
            />
            <span className="hidden sm:inline">{t('favorites.navLabel')}</span>
            {favoritesCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 text-white text-[10px] px-1 font-bold">
                {favoritesCount}
              </span>
            )}
          </Link>

          {/* Propose Heritage Button */}
          <Link
            to="/propose"
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all shadow-xs ${
              isActive('/propose')
                ? 'bg-primary text-primary-foreground'
                : 'bg-primary/10 text-primary hover:bg-primary/20'
            }`}
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span>{t('nav.proposeHeritage')}</span>
          </Link>

          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">
                {languages.find(l => l.code === i18n.language)?.name}
              </span>
            </button>
            {langOpen && (
              <div className="absolute end-0 top-full mt-1 w-36 rounded-xl border border-border bg-card shadow-xl z-50 p-1">
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => changeLang(lang.code)}
                    className={`block w-full px-3 py-1.5 text-start text-xs rounded-lg transition-colors ${
                      i18n.language === lang.code
                        ? 'bg-primary/10 text-primary font-bold'
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden rounded-xl p-2 text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-card p-4 space-y-2 shadow-xl">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                isActive(link.to)
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-muted'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <Link
            to="/propose"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold bg-primary/10 text-primary hover:bg-primary/20"
          >
            <PlusCircle className="h-4 w-4" />
            <span>{t('nav.proposeHeritage')}</span>
          </Link>

          <Link
            to="/favorites"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-muted-foreground hover:bg-muted"
          >
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
              <span>{t('favorites.navLabel')}</span>
            </div>
            {favoritesCount > 0 && (
              <span className="rounded-full bg-amber-500 text-white text-xs px-2 py-0.5 font-bold">
                {favoritesCount}
              </span>
            )}
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
