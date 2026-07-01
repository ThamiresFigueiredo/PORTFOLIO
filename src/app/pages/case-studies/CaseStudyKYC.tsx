import { CaseStudyLayout, CaseStudySection } from '../../components/CaseStudyLayout';

export function CaseStudyKYC() {
  return (
    <CaseStudyLayout title="Decoupling KYC from Core Banking Architecture" tags={['Platform Architecture', 'KYC', 'Technical Debt', 'Scalability']}>
      <CaseStudySection title="Context">
        <p className="text-[#9CA3AF] leading-relaxed mb-4">Our KYC system was tightly coupled with the core banking platform, creating significant technical debt and limiting our ability to innovate. Every new product launch required custom KYC implementations, slowing time-to-market.</p>
      </CaseStudySection>
      <CaseStudySection title="Problem">
        <ul className="list-disc list-inside space-y-2 text-[#9CA3AF]">
          <li>KYC logic was duplicated across different systems and products</li>
          <li>Changes to KYC requirements required coordinated deployments across multiple services</li>
          <li>New products needed 2-3 months to implement KYC from scratch</li>
          <li>Compliance updates were slow and risky to deploy</li>
          <li>No single source of truth for customer validation status</li>
        </ul>
      </CaseStudySection>
      <CaseStudySection title="Product Strategy">
        <div className="space-y-4">
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><h3 className="text-lg text-[#E5E7EB] mb-2">Phase 1: Extract & Stabilize</h3><p className="text-[#9CA3AF] leading-relaxed">Create a new KYC service with clear APIs, migrating one product at a time while maintaining backward compatibility.</p></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><h3 className="text-lg text-[#E5E7EB] mb-2">Phase 2: Standardize & Scale</h3><p className="text-[#9CA3AF] leading-relaxed">Establish KYC workflows as reusable components, enabling self-service for product teams.</p></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><h3 className="text-lg text-[#E5E7EB] mb-2">Phase 3: Optimize & Extend</h3><p className="text-[#9CA3AF] leading-relaxed">Add advanced capabilities like risk-based validation, automated compliance reporting, and third-party integrations.</p></div>
        </div>
      </CaseStudySection>
      <CaseStudySection title="Impact">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">2 weeks</div><div className="text-[#9CA3AF]">KYC implementation for new products (from 3 months)</div></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">70%</div><div className="text-[#9CA3AF]">Reduction in KYC-related engineering effort</div></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">90%</div><div className="text-[#9CA3AF]">Decrease in compliance update deployment time</div></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">100%</div><div className="text-[#9CA3AF]">Audit visibility across all KYC flows</div></div>
        </div>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
