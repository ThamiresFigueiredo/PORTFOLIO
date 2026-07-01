import { useLanguage } from '../context/LanguageContext';

export function ProblemApproach() {
  const { t } = useLanguage();
  const discoveries = [
    { titleKey: 'approach.discovery1.title', contextKey: 'approach.discovery1.context', scopeKey: 'approach.discovery1.scope', insightsKeys: ['approach.discovery1.insight1','approach.discovery1.insight2','approach.discovery1.insight3'], decisionsKeys: ['approach.discovery1.decision1','approach.discovery1.decision2','approach.discovery1.decision3'] },
    { titleKey: 'approach.discovery2.title', contextKey: 'approach.discovery2.context', scopeKey: 'approach.discovery2.scope', insightsKeys: ['approach.discovery2.insight1','approach.discovery2.insight2','approach.discovery2.insight3'], decisionsKeys: ['approach.discovery2.decision1','approach.discovery2.decision2','approach.discovery2.decision3'] },
    { titleKey: 'approach.discovery3.title', contextKey: 'approach.discovery3.context', scopeKey: 'approach.discovery3.scope', insightsKeys: ['approach.discovery3.insight1','approach.discovery3.insight2','approach.discovery3.insight3'], decisionsKeys: ['approach.discovery3.decision1','approach.discovery3.decision2','approach.discovery3.decision3'] },
    { titleKey: 'approach.discovery4.title', contextKey: 'approach.discovery4.context', scopeKey: 'approach.discovery4.scope', insightsKeys: ['approach.discovery4.insight1','approach.discovery4.insight2','approach.discovery4.insight3'], constraintKey: 'approach.discovery4.constraint', decisionsKeys: ['approach.discovery4.decision1','approach.discovery4.decision2','approach.discovery4.decision3'] },
  ];
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl lg:text-4xl tracking-tight font-semibold text-foreground mb-3">{t('approach.title')}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-4" />
          <p className="text-lg text-foreground/70 max-w-3xl leading-relaxed">{t('approach.subtitle')}</p>
        </div>
        <div className="mb-16 bg-card/30 border border-primary/10 p-8 lg:p-10 rounded-xl">
          <h3 className="text-xl text-primary mb-6">{t('approach.frameworkTitle')}</h3>
          <ul className="space-y-3">
            {['approach.principle1','approach.principle2','approach.principle3','approach.principle4','approach.principle5'].map((key, i) => (
              <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/80 leading-relaxed">{t(key)}</span></li>
            ))}
          </ul>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {discoveries.map((d, index) => (
            <div key={index} className="group bg-card border border-primary/15 p-8 rounded-xl shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
              <h3 className="text-xl text-primary mb-4">{t(d.titleKey)}</h3>
              <div className="mb-4"><h4 className="text-sm font-semibold text-foreground/60 uppercase tracking-wider mb-2">{t('approach.contextLabel')}</h4><p className="text-foreground/80 text-sm leading-relaxed">{t(d.contextKey)}</p></div>
              <div className="mb-4"><h4 className="text-sm font-semibold text-foreground/60 uppercase tracking-wider mb-2">{t('approach.scopeLabel')}</h4><p className="text-foreground/80 text-sm leading-relaxed">{t(d.scopeKey)}</p></div>
              <div className="mb-4"><h4 className="text-sm font-semibold text-foreground/60 uppercase tracking-wider mb-3">{t('approach.insightsLabel')}</h4><ul className="space-y-2">{d.insightsKeys.map((key, i) => <li key={i} className="flex items-start gap-2"><div className="w-1 h-1 bg-primary/60 mt-2 flex-shrink-0" /><span className="text-foreground/70 text-sm">{t(key)}</span></li>)}</ul></div>
              {(d as any).constraintKey && <div className="mb-4 p-3 bg-muted/30 border border-primary/10 rounded-lg"><h4 className="text-sm font-semibold text-foreground/60 uppercase tracking-wider mb-2">{t('approach.constraintLabel')}</h4><p className="text-foreground/70 text-sm italic">{t((d as any).constraintKey)}</p></div>}
              <div className="pt-4 border-t border-border/50"><h4 className="text-sm font-semibold text-foreground/60 uppercase tracking-wider mb-3">{t('approach.decisionsLabel')}</h4><ul className="space-y-2">{d.decisionsKeys.map((key, i) => <li key={i} className="flex items-start gap-2"><div className="w-1 h-1 bg-secondary/60 mt-2 flex-shrink-0" /><span className="text-foreground/70 text-sm">{t(key)}</span></li>)}</ul></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
