import { useTranslation } from 'react-i18next';
import { ArrowDown, Shield, Users, Globe } from 'lucide-react';

const AboutPage = () => {
  const { t } = useTranslation();

  const steps = [
    { icon: Shield, title: t('about.step1'), desc: t('about.step1Desc') },
    { icon: Users, title: t('about.step2'), desc: t('about.step2Desc') },
    { icon: Globe, title: t('about.step3'), desc: t('about.step3Desc') },
  ];

  return (
    <div className="container-app py-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground mb-8">{t('about.title')}</h1>

      {/* What is this */}
      <section className="mb-10">
        <h2 className="text-xl font-bold text-foreground mb-3">{t('about.whatIsThis')}</h2>
        <p className="text-muted-foreground leading-relaxed">{t('about.whatIsThisText')}</p>
      </section>

      {/* How it works */}
      <section className="mb-10">
        <h2 className="text-xl font-bold text-foreground mb-6">{t('about.howItWorks')}</h2>
        <div className="space-y-4">
          {steps.map((step, i) => (
            <div key={i}>
              <div className="flex items-start gap-4 rounded-lg border border-border bg-card p-5 shadow-card">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <step.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{step.desc}</p>
                </div>
              </div>
              {i < steps.length - 1 && <div className="flex justify-center py-1"><ArrowDown className="h-5 w-5 text-muted-foreground/50" /></div>}
            </div>
          ))}
        </div>
      </section>

      {/* Access Policy Table */}
      <section className="mb-10">
        <h2 className="text-xl font-bold text-foreground mb-4">{t('about.accessPolicy')}</h2>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-3 text-start font-semibold text-foreground">{t('about.level')}</th>
                <th className="px-4 py-3 text-start font-semibold text-foreground">{t('about.condition')}</th>
                <th className="px-4 py-3 text-start font-semibold text-foreground">{t('about.scope')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              <tr>
                <td className="px-4 py-3"><span className="inline-block rounded-full bg-success px-3 py-1 text-xs font-medium text-success-foreground">{t('accessLevels.public')}</span></td>
                <td className="px-4 py-3 text-muted-foreground">{t('about.publicCondition')}</td>
                <td className="px-4 py-3 text-muted-foreground">{t('about.publicScope')}</td>
              </tr>
              <tr>
                <td className="px-4 py-3"><span className="inline-block rounded-full bg-warning px-3 py-1 text-xs font-medium text-warning-foreground">{t('accessLevels.registered')}</span></td>
                <td className="px-4 py-3 text-muted-foreground">{t('about.registeredCondition')}</td>
                <td className="px-4 py-3 text-muted-foreground">{t('about.registeredScope')}</td>
              </tr>
              <tr>
                <td className="px-4 py-3"><span className="inline-block rounded-full bg-danger px-3 py-1 text-xs font-medium text-danger-foreground">{t('accessLevels.restricted')}</span></td>
                <td className="px-4 py-3 text-muted-foreground">{t('about.restrictedCondition')}</td>
                <td className="px-4 py-3 text-muted-foreground">{t('about.restrictedScope')}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Partners */}
      <section>
        <h2 className="text-xl font-bold text-foreground mb-4">{t('about.partners')}</h2>
        <div className="flex flex-wrap items-center justify-center gap-8 rounded-lg border border-border bg-card p-8">
          <span className="text-lg font-semibold text-muted-foreground">{t('about.partner1')}</span>
          <span className="text-lg font-semibold text-muted-foreground">{t('about.partner2')}</span>
          <span className="text-lg font-semibold text-muted-foreground">{t('about.partner3')}</span>
          <span className="text-lg font-semibold text-muted-foreground">{t('about.partner4')}</span>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
