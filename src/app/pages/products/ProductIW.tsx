import { useLanguage } from '../../context/LanguageContext';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export function ProductIW() {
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
            <h1 className="text-4xl lg:text-5xl tracking-tight font-semibold text-foreground mb-4">{t('products.iw.title')}</h1>
            <p className="text-xl text-foreground/70 leading-relaxed">{t('products.iw.summary')}</p>
          </div>
          <div className="mb-12">
            <h2 className="text-2xl text-primary mb-6">{t('products.iw.contextTitle')}</h2>
            <ul className="space-y-3">
              {['products.iw.context1','products.iw.context2','products.iw.context3'].map((k,i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/80 leading-relaxed">{t(k)}</span></li>)}
            </ul>
          </div>
          <div className="mb-12">
            <h2 className="text-2xl text-primary mb-6">{t('products.iw.decisionsTitle')}</h2>
            <ul className="space-y-3">
              {['products.iw.decision1','products.iw.decision2','products.iw.decision3','products.iw.decision4','products.iw.decision5','products.iw.decision6'].map((k,i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/80 leading-relaxed">{t(k)}</span></li>)}
            </ul>
          </div>
          <div className="mb-12">
            <h2 className="text-2xl text-primary mb-6">{t('products.iw.impactTitle')}</h2>
            <ul className="space-y-3">
              {['products.iw.impact1','products.iw.impact2','products.iw.impact3','products.iw.impact4'].map((k,i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/80 leading-relaxed">{t(k)}</span></li>)}
            </ul>
          </div>
          <div className="mb-12">
            <h2 className="text-2xl text-primary mb-6">{t('products.iw.outcomesTitle')}</h2>
            <ul className="space-y-3 mb-6">
              {['products.iw.outcome1','products.iw.outcome2','products.iw.outcome3','products.iw.outcome4'].map((k,i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/80 leading-relaxed">{t(k)}</span></li>)}
            </ul>
            <p className="text-foreground/70 leading-relaxed italic">{t('products.iw.outcomesFinal')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
