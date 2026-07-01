import { useState } from 'react';
import { ArrowRight, Brain, Shield, Cog, Scale } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useLanguage } from '../context/LanguageContext';
import { useAccess } from '../context/AccessContext';
import { PasswordModal } from './PasswordModal';

const capabilities = [
  { icon: Brain, titleKey: 'ai.capability1.title', descKey: 'ai.capability1.desc' },
  { icon: Shield, titleKey: 'ai.capability2.title', descKey: 'ai.capability2.desc' },
  { icon: Cog, titleKey: 'ai.capability3.title', descKey: 'ai.capability3.desc' },
  { icon: Scale, titleKey: 'ai.capability4.title', descKey: 'ai.capability4.desc' },
];

const aiCaseStudies = [
  { titleKey: 'ai.case1.title', descKey: 'ai.case1.desc', link: '/case-study/ai-kyc-document-analysis', tags: ['ai.case1.tag1','ai.case1.tag2','ai.case1.tag3'] },
  { titleKey: 'ai.case2.title', descKey: 'ai.case2.desc', link: '/case-study/ai-mcp-infrastructure', tags: ['ai.case2.tag1','ai.case2.tag2','ai.case2.tag3'] },
];

export function AIIntelligentSystems() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { isAuthenticated, setPendingRoute } = useAccess();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCaseClick = (link: string) => {
    if (isAuthenticated) { navigate(link); }
    else { setPendingRoute(link); setIsModalOpen(true); }
  };

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl lg:text-4xl tracking-tight font-semibold text-foreground mb-4">{t('ai.title')}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-6" />
          <p className="text-xl text-foreground/90 max-w-4xl mb-6 leading-relaxed">{t('ai.subtitle')}</p>
          <p className="text-lg text-foreground/70 max-w-4xl leading-relaxed">{t('ai.intro')}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {capabilities.map((cap, index) => {
            const Icon = cap.icon;
            return (
              <div key={index} className="bg-card border border-primary/15 p-8 rounded-xl shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/20 border border-primary/30 rounded-xl flex items-center justify-center"><Icon className="w-6 h-6 text-primary" /></div>
                  <div className="flex-1">
                    <h3 className="text-xl text-primary mb-3 font-semibold">{t(cap.titleKey)}</h3>
                    <p className="text-foreground/70 leading-relaxed">{t(cap.descKey)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div>
          <div className="mb-8"><h3 className="text-2xl lg:text-3xl tracking-tight font-semibold text-foreground mb-3">{t('ai.casesTitle')}</h3><div className="w-16 h-0.5 bg-primary/50 rounded-full" /></div>
          <div className="grid md:grid-cols-2 gap-8">
            {aiCaseStudies.map((study, index) => (
              <button key={index} onClick={() => handleCaseClick(study.link)}
                className="group block w-full text-left bg-card border border-primary/15 p-8 rounded-xl shadow-lg hover:shadow-xl hover:border-primary/30 hover:scale-[1.02] transition-all duration-300">
                <div className="space-y-4">
                  <div className="flex items-center justify-end"><ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" /></div>
                  <h3 className="text-xl text-primary leading-tight">{t(study.titleKey)}</h3>
                  <p className="text-foreground/70 leading-relaxed">{t(study.descKey)}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {study.tags.map((tagKey, i) => <span key={i} className="px-3 py-1 bg-muted/50 text-foreground/70 text-sm border border-primary/10 rounded-lg font-medium">{t(tagKey)}</span>)}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      <PasswordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
