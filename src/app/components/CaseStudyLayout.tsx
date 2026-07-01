import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { ReactNode } from 'react';

interface CaseStudyLayoutProps {
  title: string;
  tags: string[];
  children: ReactNode;
}

export function CaseStudyLayout({ title, tags, children }: CaseStudyLayoutProps) {
  return (
    <div className="min-h-screen bg-[#0B0B0F]">
      <header className="border-b border-[#2A2A35] bg-[#1A1A22] sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-6">
          <Link to="/" className="inline-flex items-center gap-2 text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </header>
      <section className="py-16 bg-[#1A1A22] border-b border-[#2A2A35]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-6">
            {tags.map((tag, index) => (
              <span key={index} className="px-3 py-1 bg-[#2A2A35] text-[#9CA3AF] text-sm border border-[#2A2A35]">{tag}</span>
            ))}
          </div>
          <h1 className="text-4xl lg:text-5xl tracking-tight text-[#E5E7EB]">{title}</h1>
        </div>
      </section>
      <article className="py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">{children}</div>
      </article>
      <footer className="border-t border-[#2A2A35] py-12 mt-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 bg-[#7C5CFF] text-white hover:bg-[#5A3EFF] transition-colors duration-200">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Case Studies</span>
          </Link>
        </div>
      </footer>
    </div>
  );
}

export function CaseStudySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl tracking-tight text-[#7C5CFF] mb-4">{title}</h2>
      <div className="prose max-w-none">{children}</div>
    </section>
  );
}
