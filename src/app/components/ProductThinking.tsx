import { useLanguage } from '../context/LanguageContext';

const principleKeys = ['thinking.principle1','thinking.principle2','thinking.principle3','thinking.principle4'];

export function ProductThinking() {
  const { t } = useLanguage();
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/2" />
      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="mb-12">
          <h2 className="text-3xl lg:text-4xl tracking-tight font-semibold text-foreground mb-3">{t('thinking.title')}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </div>
        <div className="bg-card/50 backdrop-blur-sm border border-primary/20 p-10 lg:p-14 shadow-xl rounded-2xl">
          <div className="space-y-8">
            {principleKeys.map((key, index) => (
              <div key={index} className="flex items-start gap-5 group">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
                <p className="text-lg text-foreground/90 leading-relaxed font-medium">{t(key)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
