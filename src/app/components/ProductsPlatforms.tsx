import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ProductCard } from './ProductCard';
import { PasswordModal } from './PasswordModal';

export function ProductsPlatforms() {
  const { t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const interfaceProducts = [
    { title: t('products.iw.title'), description: t('products.iw.summary'), link: '/products/iw' },
    { title: t('products.mobile.title'), description: t('products.mobile.summary'), link: '/products/mobile' },
    { title: t('products.bge.title'), description: t('products.bge.description'), link: '/products/bge' },
    { title: t('products.aarinmin.title'), description: t('products.aarinmin.summary'), link: '/products/aarinmin' },
  ];

  const dataInfraProducts = [
    { title: t('products.core.kyc.title'), description: t('products.core.kyc.desc'), link: '/products/kyc' },
    { title: t('products.core.slc.title'), description: t('products.core.slc.desc'), link: '/products/slc' },
    { title: t('products.core.subacquiring.title'), description: t('products.core.subacquiring.desc'), link: '/products/subacquiring' },
    { title: t('products.core.pix.title'), description: t('products.core.pix.desc'), link: '/products/pix' },
    { title: 'External Integrations', description: t('integrations.intro'), link: '/products/external-integrations' },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl lg:text-4xl tracking-tight font-semibold text-foreground mb-3">{t('products.title')}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-4" />
          <p className="text-lg text-foreground/70 leading-relaxed max-w-2xl">{t('products.intro')}</p>
        </div>
        <div className="mb-16">
          <div className="mb-8"><h3 className="text-2xl lg:text-3xl tracking-tight font-semibold text-foreground mb-3">{t('products.interfaceTitle')}</h3><div className="w-16 h-0.5 bg-primary/50 rounded-full" /></div>
          <div className="grid md:grid-cols-2 gap-6">
            {interfaceProducts.map((p, i) => <ProductCard key={i} title={p.title} description={p.description} category="interface" link={p.link} onRequestAccess={() => setIsModalOpen(true)} />)}
          </div>
        </div>
        <div>
          <div className="mb-8"><h3 className="text-2xl lg:text-3xl tracking-tight font-semibold text-foreground mb-3">{t('products.dataInfraTitle')}</h3><div className="w-16 h-0.5 bg-secondary/50 rounded-full" /></div>
          <div className="grid md:grid-cols-2 gap-6">
            {dataInfraProducts.map((p, i) => <ProductCard key={i} title={p.title} description={p.description} category="data-infrastructure" link={p.link} onRequestAccess={() => setIsModalOpen(true)} />)}
          </div>
        </div>
      </div>
      <PasswordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
