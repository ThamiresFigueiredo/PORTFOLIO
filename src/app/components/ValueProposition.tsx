import { Network, Shield, TrendingUp, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const values = [
  { icon: Network, titleKey: 'value.systemThinking', descKey: 'value.systemThinking.desc' },
  { icon: Shield, titleKey: 'value.regulatedDesign', descKey: 'value.regulatedDesign.desc' },
  { icon: TrendingUp, titleKey: 'value.scalability', descKey: 'value.scalability.desc' },
  { icon: Users, titleKey: 'value.leadership', descKey: 'value.leadership.desc' },
];

export function ValueProposition() {
  const { t } = useLanguage();
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div key={index} className="bg-card p-8 border border-primary/15 rounded-xl shadow-lg hover:shadow-xl hover:border-primary/30 hover:scale-[1.02] transition-all duration-300 group">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                </div>
                <h3 className="text-lg mb-3 text-primary">{t(value.titleKey)}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{t(value.descKey)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
