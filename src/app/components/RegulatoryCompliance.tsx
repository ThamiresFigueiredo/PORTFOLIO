import { useLanguage } from '../context/LanguageContext';

export function RegulatoryCompliance() {
  const { t } = useLanguage();
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl lg:text-4xl tracking-tight text-primary mb-4">{t('regulatory.title')}</h2>
          <p className="text-lg text-foreground/70 leading-relaxed">{t('regulatory.intro')}</p>
        </div>
        <div className="space-y-8">
          <div className="bg-card border border-primary/15 p-8 lg:p-10 shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300 rounded-xl">
            <h3 className="text-2xl text-primary mb-3">{t('regulatory.garnishment.title')}</h3>
            <p className="text-foreground/70 mb-6 leading-relaxed">{t('regulatory.garnishment.description')}</p>
            <ul className="space-y-3">
              {['regulatory.garnishment.focus1','regulatory.garnishment.focus2','regulatory.garnishment.focus3'].map((key, i) => (
                <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/70">{t(key)}</span></li>
              ))}
            </ul>
          </div>
          <div className="bg-card border border-primary/15 p-8 lg:p-10 shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300 rounded-xl">
            <h3 className="text-2xl text-primary mb-3">{t('regulatory.ccs.title')}</h3>
            <p className="text-foreground/70 mb-8 leading-relaxed">{t('regulatory.ccs.context')}</p>
            <h4 className="text-lg text-primary mb-4">{t('regulatory.ccs.scope')}</h4>
            <ul className="space-y-2 mb-8">
              {['regulatory.ccs.scope1','regulatory.ccs.scope2','regulatory.ccs.scope3'].map((key, i) => (
                <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/70">{t(key)}</span></li>
              ))}
            </ul>
            <h4 className="text-lg text-primary mb-4">{t('regulatory.ccs.impact')}</h4>
            <ul className="space-y-2">
              {['regulatory.ccs.impact1','regulatory.ccs.impact2','regulatory.ccs.impact3'].map((key, i) => (
                <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/70">{t(key)}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
