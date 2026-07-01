import { CaseStudyLayout, CaseStudySection } from '../../components/CaseStudyLayout';

export function CaseStudyPixIdentity() {
  return (
    <CaseStudyLayout title="Real-Time Identity Validation for Pix" tags={['Identity', 'Real-time Systems', 'Compliance', 'Fintech']}>
      <CaseStudySection title="Context">
        <p className="text-[#9CA3AF] leading-relaxed mb-4">Pix, Brazil's instant payment system launched by the Central Bank, revolutionized financial transactions by enabling real-time transfers 24/7. However, this speed introduced significant challenges around identity validation and fraud prevention.</p>
      </CaseStudySection>
      <CaseStudySection title="Problem">
        <ul className="list-disc list-inside space-y-2 text-[#9CA3AF]">
          <li>Validate user identity in real-time without creating friction</li>
          <li>Meet regulatory requirements for financial transactions</li>
          <li>Prevent fraud while minimizing false positives</li>
          <li>Handle peak volumes during high-traffic periods</li>
          <li>Integrate with existing banking infrastructure</li>
        </ul>
      </CaseStudySection>
      <CaseStudySection title="Key Decisions">
        <div className="space-y-4">
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><h3 className="text-lg text-[#E5E7EB] mb-2">Pre-validate at onboarding</h3><p className="text-[#9CA3AF] leading-relaxed">We moved intensive validation to account creation, accepting friction upfront to enable seamless real-time transactions later.</p></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><h3 className="text-lg text-[#E5E7EB] mb-2">Risk-based validation levels</h3><p className="text-[#9CA3AF] leading-relaxed">Rather than applying the same validation to all transactions, we implemented adaptive thresholds based on risk signals.</p></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><h3 className="text-lg text-[#E5E7EB] mb-2">Cached identity data</h3><p className="text-[#9CA3AF] leading-relaxed">We cached validated identity data with smart refresh policies, balancing data freshness against real-time performance requirements.</p></div>
        </div>
      </CaseStudySection>
      <CaseStudySection title="Impact">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">&lt;200ms</div><div className="text-[#9CA3AF]">Average validation time</div></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">99.9%</div><div className="text-[#9CA3AF]">System availability</div></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">40%</div><div className="text-[#9CA3AF]">Reduction in fraud incidents</div></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">Zero</div><div className="text-[#9CA3AF]">Regulatory violations</div></div>
        </div>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
