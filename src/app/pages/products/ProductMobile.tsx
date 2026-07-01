import { useLanguage } from '../../context/LanguageContext';
import { ProductDetailLayout } from '../../components/ProductDetailLayout';

export function ProductMobile() {
  const { t } = useLanguage();
  return (
    <ProductDetailLayout
      title={t('products.mobile.title')}
      summary={t('products.mobile.summary')}
      contextTitle={t('products.mobile.contextTitle')}
      contextItems={[t('products.mobile.context1'), t('products.mobile.context2'), t('products.mobile.context3')]}
      decisionsTitle={t('products.mobile.decisionsTitle')}
      decisionItems={[t('products.mobile.decision1'), t('products.mobile.decision2'), t('products.mobile.decision3')]}
      impactTitle={t('products.mobile.impactTitle')}
      impactItems={[t('products.mobile.impact1'), t('products.mobile.impact2'), t('products.mobile.impact3')]}
      backLabel={t('nav.backToHome') || 'Back to Home'}
    />
  );
}
