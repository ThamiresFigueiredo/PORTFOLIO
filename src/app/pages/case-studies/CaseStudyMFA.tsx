import { CaseStudyLayout, CaseStudySection } from '../../components/CaseStudyLayout';

export function CaseStudyMFA() {
  return (
    <CaseStudyLayout title="Customizable MFA Authentication Platform" tags={['Authentication', 'Security', 'Platform', 'User Experience']}>
      <CaseStudySection title="Context">
        <p className="text-[#9CA3AF] leading-relaxed mb-4">As cyber threats increased and regulatory requirements tightened, our financial institution needed to enhance authentication security across all products. A one-size-fits-all MFA approach didn't work across diverse user segments and risk profiles.</p>
      </CaseStudySection>
      <CaseStudySection title="Problem">
        <ul className="list-disc list-inside space-y-2 text-[#9CA3AF]">
          <li>Fixed authentication flows couldn't adapt to different risk scenarios</li>
          <li>All users received the same authentication challenge regardless of risk profile</li>
          <li>High friction for low-risk operations frustrated users</li>
          <li>No ability to quickly respond to emerging security threats</li>
          <li>Product teams couldn't customize authentication to their specific needs</li>
        </ul>
      </CaseStudySection>
      <CaseStudySection title="Product Strategy">
        <div className="space-y-4">
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><h3 className="text-lg text-[#E5E7EB] mb-2">Risk-Based Authentication</h3><p className="text-[#9CA3AF] leading-relaxed">Authentication challenges adapt based on real-time risk signals: user behavior, device fingerprint, location, transaction amount, and historical patterns.</p></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><h3 className="text-lg text-[#E5E7EB] mb-2">Composable Authentication Methods</h3><p className="text-[#9CA3AF] leading-relaxed">Product teams can compose authentication flows from a library of methods: SMS, email, authenticator apps, biometrics, push notifications.</p></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><h3 className="text-lg text-[#E5E7EB] mb-2">Configurable Policies</h3><p className="text-[#9CA3AF] leading-relaxed">Security and product teams can define authentication policies through a configuration interface, enabling rapid responses to security threats.</p></div>
        </div>
      </CaseStudySection>
      <CaseStudySection title="Impact">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">60%</div><div className="text-[#9CA3AF]">Reduction in authentication friction for low-risk scenarios</div></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">45%</div><div className="text-[#9CA3AF]">Decrease in account takeover incidents</div></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">95%</div><div className="text-[#9CA3AF]">Authentication success rate (up from 78%)</div></div>
          <div className="bg-[#1A1A22] border border-[#2A2A35] p-6"><div className="text-3xl text-[#7C5CFF] mb-2">3 days</div><div className="text-[#9CA3AF]">Time to implement authentication for new products</div></div>
        </div>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
