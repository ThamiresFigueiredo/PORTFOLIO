import { useLanguage } from '../context/LanguageContext';

export function About() {
  const { t } = useLanguage();
  return (
    <section className="py-24 bg-card/50 backdrop-blur-sm border-y border-primary/10">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl lg:text-4xl tracking-tight font-semibold text-foreground mb-3">{t('about.title')}</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
            </div>
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p className="text-lg">{t('about.p1')}</p>
              <p className="text-lg">{t('about.p2')}</p>
              <p className="text-lg">{t('about.p3')}</p>
              <p className="text-lg">{t('about.p4')}</p>
              <p className="text-lg font-medium text-foreground/90">{t('about.p5')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
