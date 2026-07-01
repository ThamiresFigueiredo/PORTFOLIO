import { useLanguage } from '../../context/LanguageContext';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export function ProductAarinmin() {
  const { t } = useLanguage();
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
            <h1 className="text-4xl lg:text-5xl tracking-tight font-semibold text-foreground mb-4">{t('products.aarinmin.title')}</h1>
            <p className="text-xl text-foreground/70 leading-relaxed">{t('products.aarinmin.summary')}</p>
          </div>
          <div className="mb-12">
            <h2 className="text-2xl text-primary mb-6">{t('products.aarinmin.contextTitle')}</h2>
            <ul className="space-y-3">{['products.aarinmin.context1','products.aarinmin.context2','products.aarinmin.context3','products.aarinmin.context4'].map((k,i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/80 leading-relaxed">{t(k)}</span></li>)}</ul>
          </div>
          <div className="mb-12">
            <h2 className="text-2xl text-primary mb-6">{t('products.aarinmin.decisionsTitle')}</h2>
            <ul className="space-y-3">{['products.aarinmin.decision1','products.aarinmin.decision2','products.aarinmin.decision3','products.aarinmin.decision4','products.aarinmin.decision5','products.aarinmin.decision6'].map((k,i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/80 leading-relaxed">{t(k)}</span></li>)}</ul>
          </div>
          <div className="mb-12">
            <h2 className="text-2xl text-primary mb-6">{t('products.aarinmin.impactTitle')}</h2>
            <ul className="space-y-3">{['products.aarinmin.impact1','products.aarinmin.impact2','products.aarinmin.impact3','products.aarinmin.impact4'].map((k,i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/80 leading-relaxed">{t(k)}</span></li>)}</ul>
          </div>
          <div className="pt-8 border-t border-border/50">
            <div className="mb-8"><h2 className="text-2xl text-primary mb-3">{t('products.aarinmin.resultsTitle')}</h2><p className="text-foreground/70 leading-relaxed">{t('products.aarinmin.resultsSubtitle')}</p></div>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[{t:'metric1Title',v:'metric1Value',d:'metric1Desc'},{t:'metric2Title',v:'metric2Value',d:'metric2Desc'},{t:'metric3Title',v:'metric3Value',d:'metric3Desc'}].map((m,i) => (
                <div key={i} className="bg-card border border-primary/15 p-6 rounded-xl shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300">
                  <h3 className="text-sm uppercase tracking-wider text-foreground/60 mb-2 font-medium">{t(`products.aarinmin.${m.t}`)}</h3>
                  <div className="text-4xl font-bold text-primary mb-3">{t(`products.aarinmin.${m.v}`)}</div>
                  <p className="text-foreground/70 text-sm leading-relaxed">{t(`products.aarinmin.${m.d}`)}</p>
                </div>
              ))}
            </div>
            <div className="bg-muted/30 border border-primary/10 p-6 rounded-xl"><p className="text-foreground/80 leading-relaxed font-medium">{t('products.aarinmin.resultsFinal')}</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
