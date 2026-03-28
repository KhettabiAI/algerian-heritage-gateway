import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-border bg-card mt-16">
      <div className="container-app py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-primary-foreground font-bold text-xs">ت</span>
              </div>
              <span className="font-bold text-foreground text-sm">{t('nav.platformName')}</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t('sections.institutionalBanner')}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-3 text-sm">{t('nav.home')}</h4>
            <div className="space-y-2">
              <Link to="/about" className="block text-sm text-muted-foreground hover:text-secondary transition-colors">{t('footer.usagePolicy')}</Link>
              <Link to="/about" className="block text-sm text-muted-foreground hover:text-secondary transition-colors">{t('footer.accessAgreement')}</Link>
              <Link to="/about" className="block text-sm text-muted-foreground hover:text-secondary transition-colors">{t('footer.copyright')}</Link>
              <Link to="/access-request" className="block text-sm text-muted-foreground hover:text-secondary transition-colors">{t('footer.contactUs')}</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-3 text-sm">{t('footer.contactUs')}</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0" />{t('footer.address')}</div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0" />{t('footer.phone')}</div>
              <div className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0" />{t('footer.emailAddress')}</div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {t('nav.platformName')} — {t('footer.allRights')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
