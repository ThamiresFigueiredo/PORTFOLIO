import { useLanguage } from '../context/LanguageContext';
import { Brain, Server, Shield, Target } from 'lucide-react';

const skillBlocks = [
  { icon: Brain, titleKey: 'skills.ai.title', skills: ['skills.ai.skill1','skills.ai.skill2','skills.ai.skill3','skills.ai.skill4','skills.ai.skill5'] },
  { icon: Server, titleKey: 'skills.infra.title', skills: ['skills.infra.skill1','skills.infra.skill2','skills.infra.skill3','skills.infra.skill4','skills.infra.skill5','skills.infra.skill6'] },
  { icon: Shield, titleKey: 'skills.risk.title', skills: ['skills.risk.skill1','skills.risk.skill2','skills.risk.skill3','skills.risk.skill4','skills.risk.skill5'] },
  { icon: Target, titleKey: 'skills.leadership.title', skills: ['skills.leadership.skill1','skills.leadership.skill2','skills.leadership.skill3','skills.leadership.skill4'] },
];

export function Skills() {
  const { t } = useLanguage();
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl lg:text-4xl tracking-tight font-semibold text-foreground mb-4">{t('skills.title')}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-4" />
          <p className="text-lg text-foreground/70 max-w-3xl">{t('skills.subtitle')}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {skillBlocks.map((block, index) => {
            const Icon = block.icon;
            return (
              <div key={index} className="bg-card border border-primary/15 p-8 rounded-xl shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/20 border border-primary/30 rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl text-primary font-semibold pt-2">{t(block.titleKey)}</h3>
                </div>
                <ul className="space-y-3">
                  {block.skills.map((skillKey, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-primary/60 mt-2 flex-shrink-0 rounded-full" />
                      <span className="text-foreground/80 leading-relaxed">{t(skillKey)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
