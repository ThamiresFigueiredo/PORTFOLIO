import { Link } from 'react-router';
import { ArrowLeft, Cog, AlertTriangle, CheckCircle2, TrendingUp, Zap, Compass, Brain, Scale, Sparkles } from 'lucide-react';

export function CaseStudyAIMCP() {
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
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#7C5CFF]/20 border border-[#7C5CFF]/30"><Cog className="w-6 h-6 text-[#7C5CFF]" /></div>
            <span className="text-sm uppercase tracking-wider text-[#7C5CFF]/70 font-semibold">AI Infrastructure</span>
          </div>
          <h1 className="text-4xl lg:text-5xl tracking-tight font-semibold text-[#E5E7EB] mb-6">Building an AI-Ready Banking Infrastructure with MCP</h1>
          <p className="text-xl text-[#9CA3AF] leading-relaxed max-w-3xl">I contributed to product decisions for introducing MCP (Model Context Protocol) as a new integration layer in Aarin's Banking-as-a-Service platform.</p>
        </div>
      </div>
      <div className="py-16">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 space-y-16">
          <section>
            <div className="flex items-center gap-3 mb-6"><Compass className="w-6 h-6 text-[#7C5CFF] flex-shrink-0" /><h2 className="text-2xl text-[#7C5CFF] font-semibold">Context</h2></div>
            <p className="text-[#9CA3AF] leading-relaxed">The goal was to enable direct interaction between AI agents (e.g., Claude, Cursor) and financial services such as Pix, accounts, and boleto operations, without requiring custom integrations for each partner.</p>
          </section>
          <section>
            <div className="flex items-start gap-4 mb-6"><AlertTriangle className="w-6 h-6 text-[#FF2D7A] mt-1 flex-shrink-0" /><h2 className="text-2xl text-[#7C5CFF] font-semibold">Problem</h2></div>
            <p className="text-[#9CA3AF] leading-relaxed mb-4">Before MCP, the platform was only accessible via REST APIs. This created friction for a growing segment of clients building AI-driven workflows:</p>
            <ul className="space-y-3 mb-6">
              {['every integration required custom development','partners had to handle authentication, orchestration, and context manually','no standardized way for AI agents to interact with financial systems'].map((item,i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-[#7C5CFF]/60 mt-2.5 flex-shrink-0" /><span className="text-[#9CA3AF] leading-relaxed">{item}</span></li>)}
            </ul>
          </section>
          <section>
            <div className="flex items-center gap-3 mb-6"><Cog className="w-6 h-6 text-[#7C5CFF] flex-shrink-0" /><h2 className="text-2xl text-[#7C5CFF] font-semibold">Solution</h2></div>
            <div className="bg-[#1A1A22] border border-[#7C5CFF]/15 p-8 rounded-xl mb-6">
              <p className="text-[#9CA3AF] leading-relaxed mb-4">The system enables AI agents to:</p>
              <ul className="space-y-3">
                {['connect once via MCP','authenticate via API Gateway','call discrete financial tools (e.g., balance, Pix, boleto)','receive structured responses'].map((item,i) => <li key={i} className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-[#22C55E] mt-0.5 flex-shrink-0" /><span className="text-[#9CA3AF] leading-relaxed">{item}</span></li>)}
              </ul>
            </div>
            <div className="bg-[#1A1A22] border border-[#7C5CFF]/10 p-6 rounded-xl">
              <p className="text-[#E5E7EB] leading-relaxed"><strong className="text-[#7C5CFF]">Key product principle:</strong></p>
              <p className="text-lg text-[#E5E7EB] mt-2 font-medium">Expose capabilities as tools, not endpoints</p>
              <p className="text-[#9CA3AF] mt-2 text-sm">This simplifies integration and reduces surface area for misuse.</p>
            </div>
          </section>
          <section>
            <div className="flex items-center gap-3 mb-6"><Scale className="w-6 h-6 text-[#7C5CFF] flex-shrink-0" /><h2 className="text-2xl text-[#7C5CFF] font-semibold">Key Product Decisions</h2></div>
            <div className="space-y-6">
              {['1. Focus on infrastructure, not AI models','2. Tool-based design over generic endpoints','3. Documentation as part of the product','4. Governance as a first-class concern'].map((title,i) => (
                <div key={i} className="bg-[#1A1A22] border border-[#7C5CFF]/15 p-6 rounded-xl"><h3 className="text-lg text-[#7C5CFF] mb-3 font-semibold">{title}</h3></div>
              ))}
            </div>
          </section>
          <section>
            <div className="flex items-start gap-4 mb-6"><TrendingUp className="w-6 h-6 text-[#22C55E] mt-1 flex-shrink-0" /><h2 className="text-2xl text-[#7C5CFF] font-semibold">Impact</h2></div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#1A1A22] border border-[#7C5CFF]/15 p-6 rounded-xl"><div className="flex items-center gap-3 mb-3"><Zap className="w-6 h-6 text-[#7C5CFF]" /><div className="text-3xl font-bold text-[#7C5CFF]">~2 weeks</div></div><p className="text-[#9CA3AF]">Delivered full MCP server with 8 financial tools</p></div>
              <div className="bg-[#1A1A22] border border-[#7C5CFF]/15 p-6 rounded-xl"><p className="text-[#9CA3AF] leading-relaxed">Validated with real AI agents (Claude, Cursor, Kiro)</p></div>
              <div className="bg-[#1A1A22] border border-[#7C5CFF]/15 p-6 rounded-xl"><p className="text-[#9CA3AF] leading-relaxed">Positioned the company as an early adopter of MCP in the Brazilian BaaS market</p></div>
              <div className="bg-[#1A1A22] border border-[#7C5CFF]/15 p-6 rounded-xl"><p className="text-[#9CA3AF] leading-relaxed">Enabled partners to integrate AI workflows without custom infrastructure</p></div>
            </div>
          </section>
          <section>
            <div className="flex items-center gap-3 mb-6"><Sparkles className="w-6 h-6 text-[#3B82F6] flex-shrink-0" /><h2 className="text-2xl text-[#7C5CFF] font-semibold">AI Evolution Opportunities</h2></div>
            <ul className="space-y-3">
              {['intent-based routing of tool calls','anomaly detection in usage patterns','AI-assisted onboarding for partners','financial summarization for agent responses'].map((item,i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-[#3B82F6]/60 mt-2.5 flex-shrink-0" /><span className="text-[#9CA3AF] leading-relaxed">{item}</span></li>)}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
