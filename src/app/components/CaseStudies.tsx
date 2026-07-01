import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useLanguage } from '../context/LanguageContext';
import { useAccess } from '../context/AccessContext';
import { PasswordModal } from './PasswordModal';

const caseStudies = [
  { titleKey: 'ai.case1.title', descKey: 'ai.case1.desc', link: '/case-study/ai-kyc-document-analysis', category: 'AI & Compliance', tags: ['ai.case1.tag1','ai.case1.tag2','ai.case1.tag3'], translateTags: true },
  { titleKey: 'ai.case2.title', descKey: 'ai.case2.desc', link: '/case-study/ai-mcp-infrastructure', category: 'AI Infrastructure', tags: ['ai.case2.tag1','ai.case2.tag2','ai.case2.tag3'], translateTags: true },
  { titleKey: 'products.iw.title', descKey: 'products.iw.summary', link: '/products/iw', category: 'Interface Product', tags: ['Operations','Backoffice','Workflow'] },
  { titleKey: 'products.mobile.title', descKey: 'products.mobile.summary', link: '/products/mobile', category: 'Interface Product', tags: ['Mobile','Risk','Fraud Prevention'] },
  { titleKey: 'products.bge.title', descKey: 'products.bge.description', link: '/products/bge', category: 'Interface Product', tags: ['BGE','Discovery','BaaS'] },
  { titleKey: 'products.aarinmin.title', descKey: 'products.aarinmin.summary', link: '/products/aarinmin', category: 'Interface Product', tags: ['Internal Tools','Operations','Admin'] },
  { titleKey: 'products.core.kyc.title', descKey: 'products.core.kyc.desc', link: '/products/kyc', category: 'Data & Infrastructure Product', tags: ['KYC','Core Banking','Compliance'] },
  { titleKey: 'products.core.slc.title', descKey: 'products.core.slc.desc', link: '/products/slc', category: 'Data & Infrastructure Product', tags: ['Settlement','Núclea','Regulatory'] },
  { titleKey: 'products.core.subacquiring.title', descKey: 'products.core.subacquiring.desc', link: '/products/subacquiring', category: 'Data & Infrastructure Product', tags: ['Payments','Subacquiring','Infrastructure'] },
  { titleKey: 'products.core.pix.title', descKey: 'products.core.pix.desc', link: '/products/pix', category: 'Data & Infrastructure Product', tags: ['Pix','Identity','Compliance'] },
  { titleKey: 'integrations.title', descKey: 'integrations.intro', link: '/products/external-integrations', category: 'Data & Infrastructure Product', tags: ['External Integrations','Regulated Systems','Platforms'] },
  { titleKey: 'cases.pix.title', descKey: 'cases.pix.description', link: '/case-study/pix-identity', category: 'Data & Infrastructure', tags: ['Identity','Real-time Systems','Compliance'] },
  { titleKey: 'cases.kyc.title', descKey: 'cases.kyc.description', link: '/case-study/kyc-decoupling', category: 'Data & Infrastructure', tags: ['Platform','Architecture','KYC'] },
  { titleKey: 'cases.mfa.title', descKey: 'cases.mfa.description', link: '/case-study/mfa-platform', category: 'Interface + Security', tags: ['Authentication','Security','Platform'] },
  { titleKey: 'cases.antifraud.title', descKey: 'cases.antifraud.description', link: '/case-study/antifraud-platform', category: 'Risk & Data', tags: ['Risk','Data Platform','Fraud Prevention'] },
];

export function CaseStudies() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { isAuthenticated, setPendingRoute } = useAccess();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCaseClick = (link: string) => {
    if (isAuthenticated) { navigate(link); }
    else { setPendingRoute(link); setIsModalOpen(true); }
  };

  return (
    <section id="case-studies" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl lg:text-4xl tracking-tight font-semibold text-foreground mb-3">{t('cases.title')}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-4" />
          <p className="text-lg text-foreground/70 max-w-2xl">{t('cases.subtitle')}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <button key={index} onClick={() => handleCaseClick(study.link)}
              className="group block w-full text-left bg-card border border-primary/15 p-8 rounded-xl shadow-lg hover:shadow-xl hover:border-primary/30 hover:scale-[1.02] transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs uppercase tracking-wider text-primary/70 font-semibold">{study.category}</span>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" />
                </div>
                <h3 className="text-xl text-primary leading-tight">{t(study.titleKey)}</h3>
                <p className="text-foreground/70 leading-relaxed">{t(study.descKey)}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {study.tags.map((tag, i) => <span key={i} className="px-3 py-1 bg-muted/50 text-foreground/70 text-sm border border-primary/10 rounded-lg font-medium">{study.translateTags ? t(tag) : tag}</span>)}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      <PasswordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
