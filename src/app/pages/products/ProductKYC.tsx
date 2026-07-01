import { useLanguage } from '../../context/LanguageContext';
import { ProductDetailLayout } from '../../components/ProductDetailLayout';

export function ProductKYC() {
  const { t } = useLanguage();
  return (
    <ProductDetailLayout
      title={t('products.core.kyc.title')}
      summary={t('products.core.kyc.desc')}
      contextTitle="System Architecture"
      contextItems={[t('products.core.kyc.focus1'), t('products.core.kyc.focus2'), t('products.core.kyc.focus3')]}
      decisionsTitle={t('products.core.kyc.providersTitle')}
      decisionItems={[t('products.core.kyc.providersDesc')]}
      impactTitle="Impact"
      impactItems={['Multi-provider architecture reducing vendor lock-in', 'KYC integration reduced from 3 months to 2 weeks', 'Approval success rate target: 95%']}
      backLabel={t('nav.backToHome') || 'Back to Home'}
    />
  );
}
