import { useTranslation } from 'react-i18next';

const AboutPage = () => {
  const { t } = useTranslation();

  const architectureLayers = [
    {
      title: t('about.localLayerTitle'),
      text: t('about.localLayerText'),
      bullets: [t('about.localLayerBullet1'), t('about.localLayerBullet2')],
    },
    {
      title: t('about.intelligenceLayerTitle'),
      text: t('about.intelligenceLayerText'),
      bullets: [
        t('about.intelligenceLayerBullet1'),
        t('about.intelligenceLayerBullet2'),
        t('about.intelligenceLayerBullet3'),
      ],
    },
    {
      title: t('about.interfaceLayerTitle'),
      text: t('about.interfaceLayerText'),
      bullets: [
        t('about.interfaceLayerBullet1'),
        t('about.interfaceLayerBullet2'),
        t('about.interfaceLayerBullet3'),
      ],
    },
  ];

  const semanticRows = [
    { field: t('about.semanticRow1Field'), example: t('about.semanticRow1Example'), reference: t('about.semanticRow1Ref') },
    { field: t('about.semanticRow2Field'), example: t('about.semanticRow2Example'), reference: t('about.semanticRow2Ref') },
    { field: t('about.semanticRow3Field'), example: t('about.semanticRow3Example'), reference: t('about.semanticRow3Ref') },
    { field: t('about.semanticRow4Field'), example: t('about.semanticRow4Example'), reference: t('about.semanticRow4Ref') },
    { field: t('about.semanticRow5Field'), example: t('about.semanticRow5Example'), reference: t('about.semanticRow5Ref') },
    { field: t('about.semanticRow6Field'), example: t('about.semanticRow6Example'), reference: t('about.semanticRow6Ref') },
    { field: t('about.semanticRow7Field'), example: t('about.semanticRow7Example'), reference: t('about.semanticRow7Ref') },
    { field: t('about.semanticRow8Field'), example: t('about.semanticRow8Example'), reference: t('about.semanticRow8Ref') },
    { field: t('about.semanticRow9Field'), example: t('about.semanticRow9Example'), reference: t('about.semanticRow9Ref') },
    { field: t('about.semanticRow10Field'), example: t('about.semanticRow10Example'), reference: t('about.semanticRow10Ref') },
  ];

  const comparisonRows = [
    { dimension: t('about.compRow1Dim'), current: t('about.compRow1Current'), athar: t('about.compRow1Athar') },
    { dimension: t('about.compRow2Dim'), current: t('about.compRow2Current'), athar: t('about.compRow2Athar') },
    { dimension: t('about.compRow3Dim'), current: t('about.compRow3Current'), athar: t('about.compRow3Athar') },
    { dimension: t('about.compRow4Dim'), current: t('about.compRow4Current'), athar: t('about.compRow4Athar') },
    { dimension: t('about.compRow5Dim'), current: t('about.compRow5Current'), athar: t('about.compRow5Athar') },
  ];

  const references = [
    {
      label: t('about.reference1Label'),
      url: 'https://archives-can.dz/%D8%AA%D8%B9%D8%B1%D9%8A%D9%81/',
    },
    {
      label: t('about.reference2Label'),
      url: 'http://learn.univ-sba.dz/course/info.php?id=1093&lang=ar',
    },
    {
      label: t('about.reference3Label'),
      url: 'https://en.wikipedia.org/wiki/ISAD(G)',
    },
    {
      label: t('about.reference4Label'),
      url: 'https://dri.ie/news/ead-and-isadg-guidelines-published/',
    },
    {
      label: t('about.reference5Label'),
      url: 'https://diglib.eg.org/items/aac0a8cf-333f-40a7-ba4d-8ba01c370d2b',
    },
    {
      label: t('about.reference6Label'),
      url: 'https://socialhistoryportal.org/bestpractices/fedrep',
    },
    {
      label: t('about.reference7Label'),
      url: 'https://www.iso.org/standard/72642.html',
    },
    {
      label: t('about.reference8Label'),
      url: 'https://hrmars.com/papers_submitted/22226/metadata-interoperability-for-cultural-heritage-digital-repositories-a-case-study-in-indonesian-world-heritage-site-memory-institutions.pdf',
    },
  ];

  return (
    <div className="container-app py-8 max-w-6xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-foreground mb-3">{t('about.title')}</h1>
        <p className="text-muted-foreground leading-relaxed">{t('about.subtitle')}</p>
      </header>

      <section className="mb-8 rounded-lg border border-border bg-card p-6 shadow-card">
        <h2 className="text-xl font-bold text-foreground mb-3">{t('about.foundationTitle')}</h2>
        <p className="text-primary font-semibold mb-4">{t('about.systemName')}</p>
        <p className="text-muted-foreground leading-relaxed mb-3">{t('about.foundationText1')}</p>
        <p className="text-muted-foreground leading-relaxed">{t('about.foundationText2')}</p>
      </section>

      <section className="mb-8 rounded-lg border border-border bg-card p-6 shadow-card">
        <h2 className="text-xl font-bold text-foreground mb-3">{t('about.legalTitle')}</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">{t('about.legalText')}</p>
        <ul className="list-disc space-y-2 ps-5 text-sm text-foreground">
          <li>{t('about.legalRef1')}</li>
          <li>{t('about.legalRef2')}</li>
        </ul>
      </section>

      <section className="mb-8 rounded-lg border border-border bg-card p-6 shadow-card">
        <h2 className="text-xl font-bold text-foreground mb-3">{t('about.problemTitle')}</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">{t('about.problemText')}</p>
        <div className="rounded-lg border border-primary/25 bg-primary/5 p-4">
          <p className="text-sm font-semibold text-foreground mb-1">{t('about.questionTitle')}</p>
          <p className="text-sm text-muted-foreground leading-relaxed">{t('about.questionText')}</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-foreground mb-3">{t('about.architectureTitle')}</h2>
        <p className="text-muted-foreground leading-relaxed mb-5">{t('about.architectureIntro')}</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          {architectureLayers.map((layer) => (
            <article key={layer.title} className="rounded-lg border border-border bg-card p-5 shadow-card">
              <h3 className="font-semibold text-foreground mb-2">{layer.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">{layer.text}</p>
              <ul className="list-disc space-y-1 ps-5 text-sm text-foreground">
                {layer.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-3 text-start font-semibold text-foreground">{t('about.standardsStandard')}</th>
                <th className="px-4 py-3 text-start font-semibold text-foreground">{t('about.standardsRole')}</th>
                <th className="px-4 py-3 text-start font-semibold text-foreground">{t('about.standardsSource')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              <tr>
                <td className="px-4 py-3 font-medium text-foreground">{t('about.standardsIsad')}</td>
                <td className="px-4 py-3 text-muted-foreground">{t('about.standardsIsadRole')}</td>
                <td className="px-4 py-3 text-muted-foreground">{t('about.standardsIsadSource')}</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-foreground">{t('about.standardsDc')}</td>
                <td className="px-4 py-3 text-muted-foreground">{t('about.standardsDcRole')}</td>
                <td className="px-4 py-3 text-muted-foreground">{t('about.standardsDcSource')}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-foreground mb-3">{t('about.semanticCardTitle')}</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">{t('about.semanticCardIntro')}</p>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-3 text-start font-semibold text-foreground">{t('about.semanticTableField')}</th>
                <th className="px-4 py-3 text-start font-semibold text-foreground">{t('about.semanticTableExample')}</th>
                <th className="px-4 py-3 text-start font-semibold text-foreground">{t('about.semanticTableReference')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {semanticRows.map((row) => (
                <tr key={row.field}>
                  <td className="px-4 py-3 font-medium text-foreground">{row.field}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.example}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.reference}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-foreground mb-3">{t('about.comparisonTitle')}</h2>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-3 text-start font-semibold text-foreground">{t('about.comparisonDimension')}</th>
                <th className="px-4 py-3 text-start font-semibold text-foreground">{t('about.comparisonCurrent')}</th>
                <th className="px-4 py-3 text-start font-semibold text-foreground">{t('about.comparisonAthar')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {comparisonRows.map((row) => (
                <tr key={row.dimension}>
                  <td className="px-4 py-3 font-medium text-foreground">{row.dimension}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.current}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.athar}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-foreground mb-4">{t('about.guideTitle')}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <article className="rounded-lg border border-border bg-card p-5 shadow-card">
            <h3 className="font-semibold text-foreground mb-3">{t('about.guidePhase1Title')}</h3>
            <ul className="list-disc space-y-1 ps-5 text-sm text-muted-foreground">
              <li>{t('about.guidePhase1Bullet1')}</li>
              <li>{t('about.guidePhase1Bullet2')}</li>
              <li>{t('about.guidePhase1Bullet3')}</li>
            </ul>
          </article>
          <article className="rounded-lg border border-border bg-card p-5 shadow-card">
            <h3 className="font-semibold text-foreground mb-3">{t('about.guidePhase2Title')}</h3>
            <ul className="list-disc space-y-1 ps-5 text-sm text-muted-foreground">
              <li>{t('about.guidePhase2Bullet1')}</li>
              <li>{t('about.guidePhase2Bullet2')}</li>
              <li>{t('about.guidePhase2Bullet3')}</li>
            </ul>
          </article>
          <article className="rounded-lg border border-border bg-card p-5 shadow-card">
            <h3 className="font-semibold text-foreground mb-3">{t('about.guidePhase3Title')}</h3>
            <ul className="list-disc space-y-1 ps-5 text-sm text-muted-foreground">
              <li>{t('about.guidePhase3Bullet1')}</li>
              <li>{t('about.guidePhase3Bullet2')}</li>
              <li>{t('about.guidePhase3Bullet3')}</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="mb-8 rounded-lg border border-border bg-card p-6 shadow-card">
        <h2 className="text-xl font-bold text-foreground mb-3">{t('about.conclusionTitle')}</h2>
        <blockquote className="rounded-lg border-s-4 border-primary bg-primary/5 px-4 py-3 text-sm text-foreground leading-relaxed mb-5">
          {t('about.conclusionQuote')}
        </blockquote>
        <h3 className="font-semibold text-foreground mb-2">{t('about.recommendationsTitle')}</h3>
        <ol className="list-decimal space-y-2 ps-5 text-sm text-muted-foreground">
          <li>{t('about.recommendation1')}</li>
          <li>{t('about.recommendation2')}</li>
          <li>{t('about.recommendation3')}</li>
          <li>{t('about.recommendation4')}</li>
        </ol>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-bold text-foreground mb-3">{t('about.referencesTitle')}</h2>
        <ul className="space-y-2">
          {references.map((reference) => (
            <li key={reference.url}>
              <a
                href={reference.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex text-sm text-primary hover:underline"
              >
                {reference.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default AboutPage;
