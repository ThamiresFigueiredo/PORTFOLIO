import { useLanguage } from '../../context/LanguageContext';
import { ProductDetailLayout } from '../../components/ProductDetailLayout';

export function ProductSubacquiring() {
  const { t } = useLanguage();
  return (
    <ProductDetailLayout
      title={t('products.core.subacquiring.title')}
      summary={t('products.core.subacquiring.desc')}
      contextTitle="Context & Problem"
      contextItems={[t('products.core.subacquiring.focus1'), t('products.core.subacquiring.focus2'), t('products.core.subacquiring.focus3')]}
      decisionsTitle="Key Decisions"
      decisionItems={['Identification of strategic features (Account Updater, Tap on Phone)', 'Mapping dependencies with KYC and Antifraud', 'Prioritization of innovation vs commodity features']}
      impactTitle="Impact"
      impactItems={['Mapped complete problem space', 'Structured integration strategy', 'Aligned product with revenue model']}
      backLabel={t('nav.backToHome') || 'Back to Home'}
    />
  );
}
