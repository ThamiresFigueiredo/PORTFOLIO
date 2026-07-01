import { CaseStudyLayout, CaseStudySection } from '../../components/CaseStudyLayout';

export function CaseStudyAntifraud() {
  return (
    <CaseStudyLayout title="Antifraud Data Enrichment Platform" tags={['Risk Management', 'Data Platform', 'Fraud Prevention', 'Scalability']}>
      <CaseStudySection title="Context">
        <p className="text-[#9CA3AF] leading-relaxed mb-4">Our fraud detection system relied on basic transaction data, limiting our ability to identify sophisticated fraud patterns. As transaction volumes grew and fraud tactics evolved, we needed richer data to improve detection accuracy and reduce false positives.</p>
        <p className="text-[#9CA3AF] leading-relaxed">Fraud analysts were manually researching additional data points for suspicious transactions, which was slow, inconsistent, and didn't scale.</p>
      </CaseStudySection>
      <CaseStudySection title="Problem">
        <ul className="list-disc list-inside space-y-2 text-[#9CA3AF]">
          <li>High false positive rate frustrated legitimate customers</li>
          <li>Manual investigation processes couldn't keep pace with transaction volume</li>
          <li>Lack of contextual data prevented early detection of emerging fraud patterns</li>
          <li>Siloed data sources made it difficult to get a complete risk picture</li>
          <li>No systematic way to incorporate external fraud intelligence</li>
        </ul>
      </CaseStudySection>
      <CaseStudySection title="Product Strategy">
        <div className="space-y-4">
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><h3 className="text-lg text-[#E5E7EB] mb-2">Real-Time & Batch Enrichment</h3><p className="text-[#9CA3AF] leading-relaxed">Critical data sources enrich transactions in real-time. Less time-sensitive enrichment happens asynchronously to optimize performance.</p></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><h3 className="text-lg text-[#E5E7EB] mb-2">Pluggable Data Sources</h3><p className="text-[#9CA3AF] leading-relaxed">The platform treats data sources as plugins with standardized interfaces, enabling easy addition of new enrichment sources.</p></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><h3 className="text-lg text-[#E5E7EB] mb-2">Enrichment Orchestration</h3><p className="text-[#9CA3AF] leading-relaxed">An orchestration layer determines which enrichments to apply based on transaction type, risk signals, and cost-benefit analysis.</p></div>
        </div>
      </CaseStudySection>
      <CaseStudySection title="Impact">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">35%</div><div className="text-[#9CA3AF]">Improvement in fraud detection rate</div></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">50%</div><div className="text-[#9CA3AF]">Reduction in false positive rate</div></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">80%</div><div className="text-[#9CA3AF]">Decrease in manual investigation time</div></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">15+</div><div className="text-[#9CA3AF]">Data sources integrated</div></div>
        </div>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
