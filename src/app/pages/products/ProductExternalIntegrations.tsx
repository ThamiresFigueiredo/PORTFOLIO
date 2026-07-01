import { useLanguage } from '../../context/LanguageContext';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export function ProductExternalIntegrations() {
  const { t } = useLanguage();
  const integrations = [
    { title: t('integrations.nuclea.title'), context: t('integrations.nuclea.context'), focuses: ['integrations.nuclea.focus1','integrations.nuclea.focus2','integrations.nuclea.focus3'] },
    { title: t('integrations.dataRudder.title'), context: t('integrations.dataRudder.context'), focuses: ['integrations.dataRudder.focus1','integrations.dataRudder.focus2','integrations.dataRudder.focus3'] },
    { title: t('integrations.caf.title'), context: t('integrations.caf.context'), focuses: ['integrations.caf.focus1','integrations.caf.focus2','integrations.caf.focus3'] },
  ];
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-muted/30 border-b border-primary/10">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 py-6">
          <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"><ArrowLeft className="w-4 h-4" /><span>{t('nav.backToHome') || 'Back to Home'}</span></Link>
        </div>
      </div>
      <div className="py-16 bg-muted/30">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl lg:text-5xl tracking-tight font-semibold text-foreground mb-4">External Integrations</h1>
            <p className="text-xl text-foreground/70 leading-relaxed">{t('integrations.intro')}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {integrations.map((int, i) => (
              <div key={i} className="bg-card/50 border border-primary/10 p-8 rounded-xl">
                <h3 className="text-xl text-primary mb-3">{int.title}</h3>
                <p className="text-foreground/60 text-sm mb-6 italic">{int.context}</p>
                <h4 className="text-sm font-semibold text-foreground mb-3">Key Focus</h4>
                <ul className="space-y-2">{int.focuses.map((k, j) => <li key={j} className="flex items-start gap-2"><div className="w-1 h-1 bg-primary/60 mt-2 flex-shrink-0" /><span className="text-foreground/70 text-sm">{t(k)}</span></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
