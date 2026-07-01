import { useLanguage } from '../../context/LanguageContext';
import { ProductDetailLayout } from '../../components/ProductDetailLayout';

export function ProductSLC() {
  const { t } = useLanguage();
  return (
    <ProductDetailLayout
      title={t('products.core.slc.title')}
      summary={t('products.core.slc.desc')}
      contextTitle={t('products.core.slc.scope')}
      contextItems={[t('products.core.slc.scope1'), t('products.core.slc.scope2'), t('products.core.slc.scope3')]}
      decisionsTitle={t('products.core.slc.impact')}
      decisionItems={[t('products.core.slc.impact1'), t('products.core.slc.impact2'), t('products.core.slc.impact3'), t('products.core.slc.impact4')]}
      impactTitle="Integration"
      impactItems={[t('products.core.slc.integration')]}
      backLabel={t('nav.backToHome') || 'Back to Home'}
    />
  );
}
