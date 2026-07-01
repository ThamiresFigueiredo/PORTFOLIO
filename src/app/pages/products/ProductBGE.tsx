import { useLanguage } from '../../context/LanguageContext';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export function ProductBGE() {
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
            <h1 className="text-4xl lg:text-5xl tracking-tight font-semibold text-foreground mb-4">{t('products.bge.title')}</h1>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted/50 border border-primary/20 rounded-lg mb-6"><span className="text-sm text-foreground/70">{t('products.bge.partnership')}</span></div>
            <p className="text-xl text-foreground/70 leading-relaxed">{t('products.bge.description')}</p>
          </div>
          <div className="mb-12">
            <h2 className="text-2xl text-primary mb-6">{t('products.bge.challengesTitle')}</h2>
            <ul className="space-y-3">{['products.bge.challenge1','products.bge.challenge2','products.bge.challenge3','products.bge.challenge4'].map((k,i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/80 leading-relaxed">{t(k)}</span></li>)}</ul>
          </div>
          <div className="mb-12">
            <h2 className="text-2xl text-primary mb-6">{t('products.bge.solutionTitle')}</h2>
            <ul className="space-y-3">{['products.bge.solution1','products.bge.solution2','products.bge.solution3','products.bge.solution4'].map((k,i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/80 leading-relaxed">{t(k)}</span></li>)}</ul>
          </div>
          <div className="mb-12">
            <h2 className="text-2xl text-primary mb-6">{t('products.bge.enablesTitle')}</h2>
            <ul className="space-y-3">{['products.bge.enables1','products.bge.enables2','products.bge.enables3','products.bge.enables4'].map((k,i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/80 leading-relaxed">{t(k)}</span></li>)}</ul>
          </div>
        </div>
      </div>
    </div>
  );
}
