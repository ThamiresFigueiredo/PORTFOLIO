import { Link } from 'react-router';
import { ArrowLeft, Brain, AlertTriangle, CheckCircle2, TrendingUp, Cog, Scale, Sparkles } from 'lucide-react';

export function CaseStudyAIKYC() {
  return (
    <div className="min-h-screen bg-[#0B0B0F]">
      <div className="bg-[#1A1A22] border-b border-[#2A2A35]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 py-6">
          <Link to="/" className="inline-flex items-center gap-2 text-[#7C5CFF] hover:text-[#5A3EFF] transition-colors"><ArrowLeft className="w-4 h-4" /><span>Back to Home</span></Link>
        </div>
      </div>
      <div className="py-16 bg-[#1A1A22]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#7C5CFF]/20 border border-[#7C5CFF]/30"><Brain className="w-6 h-6 text-[#7C5CFF]" /></div>
            <span className="text-sm uppercase tracking-wider text-[#7C5CFF]/70 font-semibold">AI × Compliance</span>
          </div>
          <h1 className="text-4xl lg:text-5xl tracking-tight font-semibold text-[#E5E7EB] mb-6">AI-Assisted Legal Document Analysis for KYC Risk Decisioning</h1>
          <p className="text-xl text-[#9CA3AF] leading-relaxed max-w-3xl">I contributed to product decisions for a GenAI-powered document analysis system used in the KYC onboarding flow for business clients (PJ) in a regulated Banking-as-a-Service environment.</p>
        </div>
      </div>
      <div className="py-16">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 space-y-16">
          <section>
            <div className="flex items-center gap-3 mb-6"><Brain className="w-6 h-6 text-[#7C5CFF] flex-shrink-0" /><h2 className="text-2xl text-[#7C5CFF] font-semibold">Context</h2></div>
            <p className="text-[#9CA3AF] leading-relaxed">The goal was to determine, from complex legal documents (e.g., articles of incorporation, powers of attorney), who is authorized to act on behalf of a company and under which conditions, and to make this decision scalable without compromising regulatory safety.</p>
          </section>
          <section>
            <div className="flex items-start gap-4 mb-6"><AlertTriangle className="w-6 h-6 text-[#FF2D7A] mt-1 flex-shrink-0" /><h2 className="text-2xl text-[#7C5CFF] font-semibold">Problem</h2></div>
            <p className="text-[#9CA3AF] leading-relaxed mb-4">Before this system, all contract analysis was performed manually by compliance analysts. This created a structural bottleneck:</p>
            <ul className="space-y-3 mb-4">
              {['onboarding scalability was limited by analyst capacity','legal interpretation varied across analysts','onboarding time increased significantly','incorrect interpretation could result in unauthorized financial operations'].map((item,i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-[#7C5CFF]/60 mt-2.5 flex-shrink-0" /><span className="text-[#9CA3AF] leading-relaxed">{item}</span></li>)}
            </ul>
            <div className="bg-[#1A1A22] border border-[#7C5CFF]/10 p-6 rounded-xl"><p className="text-[#E5E7EB] leading-relaxed font-medium">The core challenge was not data extraction — it was <span className="text-[#7C5CFF]">legal interpretation under uncertainty</span>.</p></div>
          </section>
          <section>
            <div className="flex items-center gap-3 mb-6"><Cog className="w-6 h-6 text-[#7C5CFF] flex-shrink-0" /><h2 className="text-2xl text-[#7C5CFF] font-semibold">Solution</h2></div>
            <div className="bg-[#1A1A22] border border-[#7C5CFF]/15 p-8 rounded-xl mb-6">
              <h3 className="text-lg text-[#7C5CFF] mb-4 font-semibold">Dual-Model Validation Architecture</h3>
              <ul className="space-y-3 mb-4">
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-[#22C55E] mt-0.5 flex-shrink-0" /><span className="text-[#9CA3AF] leading-relaxed"><strong className="text-[#E5E7EB]">Model 1</strong> generates the output</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-[#22C55E] mt-0.5 flex-shrink-0" /><span className="text-[#9CA3AF] leading-relaxed"><strong className="text-[#E5E7EB]">Model 2</strong> independently validates it</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-[#22C55E] mt-0.5 flex-shrink-0" /><span className="text-[#9CA3AF] leading-relaxed">a <strong className="text-[#E5E7EB]">similarity score</strong> determines confidence</span></li>
              </ul>
              <div className="bg-[#0B0B0F] border border-[#7C5CFF]/10 p-4 rounded-lg">
                <p className="text-sm text-[#9CA3AF] mb-2 font-semibold">Decision logic:</p>
                <ul className="space-y-2 text-[#9CA3AF] text-sm">
                  <li>• <code className="bg-[#7C5CFF]/10 px-2 py-0.5 rounded text-[#7C5CFF]">score = 1</code> → automatic acceptance</li>
                  <li>• <code className="bg-[#7C5CFF]/10 px-2 py-0.5 rounded text-[#7C5CFF]">score &lt; 1</code> → routed to human review</li>
                  <li>• ambiguous cases → marked as <code className="bg-[#7C5CFF]/10 px-2 py-0.5 rounded text-[#7C5CFF]">null</code> and sent to analysts</li>
                </ul>
              </div>
            </div>
          </section>
          <section>
            <div className="flex items-center gap-3 mb-6"><Scale className="w-6 h-6 text-[#7C5CFF] flex-shrink-0" /><h2 className="text-2xl text-[#7C5CFF] font-semibold">Key Product Decisions</h2></div>
            <div className="space-y-6">
              {['1. Human-in-the-loop as a hard constraint','2. Dual-model validation architecture','3. Standardizing ambiguity with null','4. Prompt design driven by real-world reasoning','5. Cross-region model usage'].map((title,i) => (
                <div key={i} className="bg-[#1A1A22] border border-[#7C5CFF]/15 p-6 rounded-xl"><h3 className="text-lg text-[#7C5CFF] mb-3 font-semibold">{title}</h3></div>
              ))}
            </div>
          </section>
          <section>
            <div className="flex items-start gap-4 mb-6"><TrendingUp className="w-6 h-6 text-[#22C55E] mt-1 flex-shrink-0" /><h2 className="text-2xl text-[#7C5CFF] font-semibold">Impact</h2></div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#1A1A22] border border-[#7C5CFF]/15 p-6 rounded-xl"><div className="text-3xl font-bold text-[#7C5CFF] mb-2">~87%</div><p className="text-[#9CA3AF]">overall accuracy in structured power extraction</p></div>
              <div className="bg-[#1A1A22] border border-[#7C5CFF]/15 p-6 rounded-xl"><div className="text-3xl font-bold text-[#7C5CFF] mb-2">~94%</div><p className="text-[#9CA3AF]">accuracy for specific power types</p></div>
              <div className="bg-[#1A1A22] border border-[#7C5CFF]/15 p-6 rounded-xl"><p className="text-[#9CA3AF] leading-relaxed">Reduced manual workload by routing analysts only to complex cases</p></div>
              <div className="bg-[#1A1A22] border border-[#7C5CFF]/15 p-6 rounded-xl"><p className="text-[#9CA3AF] leading-relaxed">Evolved from POC to production-grade system with IaC and test automation</p></div>
            </div>
          </section>
          <section>
            <div className="flex items-center gap-3 mb-6"><Sparkles className="w-6 h-6 text-[#3B82F6] flex-shrink-0" /><h2 className="text-2xl text-[#7C5CFF] font-semibold">AI Evolution Opportunities</h2></div>
            <ul className="space-y-3">
              {['document complexity classification before processing','automated validation of power-of-attorney consistency','AI-assisted summaries for analysts','feedback loop from human corrections to improve models','cross-document consistency checks'].map((item,i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-[#3B82F6]/60 mt-2.5 flex-shrink-0" /><span className="text-[#9CA3AF] leading-relaxed">{item}</span></li>)}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
