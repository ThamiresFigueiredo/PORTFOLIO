import { useLanguage } from '../context/LanguageContext';

export function Journey() {
  const { t } = useLanguage();

  const journeyBlocks = [
    { titleKey: 'journey.block1.title', descKey: 'journey.block1.desc' },
    { titleKey: 'journey.block2.title', descKey: 'journey.block2.desc' },
    { titleKey: 'journey.block3.title', descKey: 'journey.block3.desc' },
    { titleKey: 'journey.block4.title', descKey: 'journey.block4.desc' },
    { titleKey: 'journey.block5.title', descKey: 'journey.block5.desc' },
    { titleKey: 'journey.block6.title', descKey: 'journey.block6.desc' },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="mb-20 text-center">
          <h2 className="text-3xl lg:text-4xl tracking-tight font-semibold text-foreground mb-3">{t('journey.title')}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-4" />
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto leading-relaxed">{t('journey.subtitle')}</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {journeyBlocks.map((block, index) => (
            <div key={index} className="bg-card border border-primary/15 p-8 rounded-xl shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 border border-primary/30">
                  <span className="text-primary font-semibold">{index + 1}</span>
                </div>
                <h3 className="text-xl text-primary font-semibold">{t(block.titleKey)}</h3>
              </div>
              <p className="text-foreground/80 leading-relaxed">{t(block.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
