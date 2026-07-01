import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

interface ProductDetailLayoutProps {
  title: string;
  summary: string;
  contextTitle: string;
  contextItems: string[];
  decisionsTitle: string;
  decisionItems: string[];
  impactTitle: string;
  impactItems: string[];
  backLabel?: string;
  relatedCaseStudy?: { title: string; link: string };
}

export function ProductDetailLayout({ title, summary, contextTitle, contextItems, decisionsTitle, decisionItems, impactTitle, impactItems, backLabel = 'Back to Home', relatedCaseStudy }: ProductDetailLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-muted/30 border-b border-primary/10">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 py-6">
          <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>{backLabel}</span>
          </Link>
        </div>
      </div>
      <div className="py-16 bg-muted/30">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl lg:text-5xl tracking-tight font-semibold text-foreground mb-4">{title}</h1>
            <p className="text-xl text-foreground/70 leading-relaxed">{summary}</p>
          </div>
          <div className="mb-12">
            <h2 className="text-2xl text-primary mb-6">{contextTitle}</h2>
            <ul className="space-y-3">{contextItems.map((item, i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-primary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/80 leading-relaxed">{item}</span></li>)}</ul>
          </div>
          <div className="mb-12">
            <h2 className="text-2xl text-primary mb-6">{decisionsTitle}</h2>
            <ul className="space-y-3">{decisionItems.map((item, i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-secondary/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/80 leading-relaxed">{item}</span></li>)}</ul>
          </div>
          <div className="mb-12">
            <h2 className="text-2xl text-primary mb-6">{impactTitle}</h2>
            <ul className="space-y-3">{impactItems.map((item, i) => <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 bg-success/60 mt-2.5 flex-shrink-0" /><span className="text-foreground/80 leading-relaxed">{item}</span></li>)}</ul>
          </div>
          {relatedCaseStudy && (
            <div className="mt-12 pt-8 border-t border-border">
              <p className="text-foreground/60 text-sm mb-3">Related case study</p>
              <Link to={relatedCaseStudy.link} className="text-primary hover:text-primary/80 font-medium transition-colors">{relatedCaseStudy.title}</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
