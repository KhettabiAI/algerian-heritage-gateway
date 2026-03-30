import { useTranslation } from 'react-i18next';
import { LayoutDashboard, FileText, Users, Settings, Clock, CheckCircle, XCircle } from 'lucide-react';

const AdminPage = () => {
  const { t } = useTranslation();

  const sidebarItems = [
    { icon: LayoutDashboard, label: t('admin.contentManagement'), active: true },
    { icon: FileText, label: t('admin.requests') },
    { icon: Users, label: t('admin.users') },
    { icon: Settings, label: t('admin.settings') },
  ];

  const stats = [
    { value: '47', label: t('admin.newItemsThisMonth'), color: 'text-primary' },
    { value: '12', label: t('admin.pendingRequests'), color: 'text-accent' },
    { value: '234', label: t('admin.activeUsers'), color: 'text-success' },
  ];

  const requests = [
    { name: 'د. أحمد بن سعيد', date: '2026-03-25', status: 'review' },
    { name: 'سارة مقراني', date: '2026-03-24', status: 'approved' },
    { name: 'كريم حداد', date: '2026-03-23', status: 'rejected' },
    { name: 'فاطمة بوزيد', date: '2026-03-22', status: 'review' },
    { name: 'محمد العربي', date: '2026-03-20', status: 'approved' },
  ];

  const statusConfig = {
    review: { label: t('admin.underReview'), icon: Clock, className: 'text-accent' },
    approved: { label: t('admin.approved'), icon: CheckCircle, className: 'text-success' },
    rejected: { label: t('admin.rejected'), icon: XCircle, className: 'text-danger' },
  };

  const semanticChecklist = [
    t('admin.semanticFieldThesaurus'),
    t('admin.semanticFieldIndexing'),
    t('admin.semanticFieldKeywords'),
    t('admin.semanticFieldDepth'),
    t('admin.semanticFieldPrompts'),
    t('admin.semanticFieldIsadg'),
    t('admin.semanticFieldDublinCore'),
    t('admin.semanticFieldCitation'),
    t('admin.semanticFieldLinks'),
  ];

  const standardsStats = [
    { label: t('admin.isadgCoverage'), value: '82%' },
    { label: t('admin.dublinCoreCoverage'), value: '79%' },
    { label: t('admin.isoCitationCoverage'), value: '74%' },
    { label: t('admin.crossCenterCoverage'), value: '69%' },
  ];

  return (
    <div className="container-app py-8">
      <div className="flex gap-6">
        {/* Sidebar */}
        <aside className="hidden md:block w-56 shrink-0">
          <div className="rounded-lg border border-border bg-card p-3 space-y-1">
            {sidebarItems.map((item, i) => (
              <button key={i} className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors ${item.active ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground hover:bg-muted'}`}>
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-foreground mb-6">{t('admin.title')}</h1>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {stats.map((stat, i) => (
              <div key={i} className="rounded-lg border border-border bg-card p-5 shadow-card">
                <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-card p-5 shadow-card mb-8">
            <h2 className="font-bold text-foreground mb-2">{t('admin.semanticCurationTitle')}</h2>
            <p className="text-sm text-muted-foreground mb-4">{t('admin.semanticCurationDescription')}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {semanticChecklist.map(field => (
                <div key={field} className="flex items-start gap-2 rounded-md border border-border bg-muted/30 px-3 py-2">
                  <CheckCircle className="h-4 w-4 text-success shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground">{field}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-4">{t('admin.semanticCurationHint')}</p>
          </div>

          <div className="rounded-lg border border-border bg-card p-5 shadow-card mb-8">
            <h2 className="font-bold text-foreground mb-4">{t('admin.standardsCompliance')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {standardsStats.map((metric) => (
                <div key={metric.label} className="rounded-md border border-border bg-muted/30 px-3 py-2">
                  <p className="text-xs text-muted-foreground">{metric.label}</p>
                  <p className="text-lg font-bold text-foreground mt-1">{metric.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Requests Table */}
          <div className="rounded-lg border border-border bg-card shadow-card overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h2 className="font-bold text-foreground">{t('admin.latestRequests')}</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-5 py-3 text-start font-semibold text-foreground">{t('admin.requester')}</th>
                    <th className="px-5 py-3 text-start font-semibold text-foreground">{t('admin.requestDate')}</th>
                    <th className="px-5 py-3 text-start font-semibold text-foreground">{t('admin.status')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {requests.map((req, i) => {
                    const sc = statusConfig[req.status as keyof typeof statusConfig];
                    return (
                      <tr key={i} className="hover:bg-muted/50 transition-colors">
                        <td className="px-5 py-3 text-foreground">{req.name}</td>
                        <td className="px-5 py-3 text-muted-foreground">{req.date}</td>
                        <td className="px-5 py-3">
                          <span className={`inline-flex items-center gap-1 text-sm font-medium ${sc.className}`}>
                            <sc.icon className="h-4 w-4" />
                            {sc.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Demo Note */}
          <p className="text-center text-sm text-muted-foreground mt-6 py-3 rounded-lg bg-muted/50">
            ⓘ {t('admin.demoNote')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
