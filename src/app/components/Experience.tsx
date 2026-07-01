import { useLanguage } from '../context/LanguageContext';

const experiences = [
  { areaKey: 'exp.banking', descKey: 'exp.banking.desc' },
  { areaKey: 'exp.kyc', descKey: 'exp.kyc.desc' },
  { areaKey: 'exp.antifraud', descKey: 'exp.antifraud.desc' },
  { areaKey: 'exp.auth', descKey: 'exp.auth.desc' },
  { areaKey: 'exp.regulatory', descKey: 'exp.regulatory.desc' },
  { areaKey: 'exp.platform', descKey: 'exp.platform.desc' },
];

export function Experience() {
  const { t } = useLanguage();
  return (
    <section className="py-24 bg-background">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl lg:text-4xl tracking-tight font-semibold text-foreground mb-3">{t('exp.title')}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-4" />
          <p className="text-lg text-foreground/70">{t('exp.subtitle')}</p>
        </div>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-primary/20 hidden md:block" />
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative md:pl-12">
                <div className="absolute left-0 top-2 w-2 h-2 bg-primary -translate-x-[3.5px] hidden md:block" />
                <div className="bg-card border border-primary/15 p-6 rounded-xl shadow-md hover:shadow-lg hover:border-primary/30 hover:scale-[1.01] transition-all duration-200">
                  <h3 className="text-lg text-primary mb-2">{t(exp.areaKey)}</h3>
                  <p className="text-foreground/70 leading-relaxed">{t(exp.descKey)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
