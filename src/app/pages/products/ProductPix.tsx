import { useLanguage } from '../../context/LanguageContext';
import { ProductDetailLayout } from '../../components/ProductDetailLayout';

export function ProductPix() {
  const { t } = useLanguage();
  return (
    <ProductDetailLayout
      title={t('products.core.pix.title')}
      summary={t('products.core.pix.desc')}
      contextTitle="Context & Problem"
      contextItems={[t('products.core.pix.focus1'), t('products.core.pix.focus2'), t('products.core.pix.focus3')]}
      decisionsTitle="Key Decisions"
      decisionItems={['Pre-validation at onboarding stage', 'Risk-based adaptive thresholds', 'Cached identity data with smart refresh']}
      impactTitle="Impact"
      impactItems={['<200ms average validation time', '99.9% system availability', '40% reduction in fraud incidents', 'Zero regulatory violations']}
      backLabel={t('nav.backToHome') || 'Back to Home'}
    />
  );
}
