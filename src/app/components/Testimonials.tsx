import { ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Testimonials() {
  const { t } = useLanguage();

  const testimonials = [
    { quoteKey: 'testimonials.noemi.quote', nameKey: 'testimonials.noemi.name', roleKey: 'testimonials.noemi.role', linkedInUrl: 'https://www.linkedin.com/in/noemi-mitsunaka/' },
    { quoteKey: 'testimonials.caroline.quote', nameKey: 'testimonials.caroline.name', roleKey: 'testimonials.caroline.role', linkedInUrl: 'https://www.linkedin.com/in/caroline-salcedo/' },
    { quoteKey: 'testimonials.beatriz.quote', nameKey: 'testimonials.beatriz.name', roleKey: 'testimonials.beatriz.role', linkedInUrl: 'https://www.linkedin.com/in/beatriz-cristina-1470761b4/' },
    { quoteKey: 'testimonials.pedro.quote', nameKey: 'testimonials.pedro.name', roleKey: 'testimonials.pedro.role', linkedInUrl: 'https://www.linkedin.com/in/pedroccrl/' },
    { quoteKey: 'testimonials.cristiano.quote', nameKey: 'testimonials.cristiano.name', roleKey: 'testimonials.cristiano.role', linkedInUrl: 'https://www.linkedin.com/in/cristiano-goncalves/' },
    { quoteKey: 'testimonials.alana.quote', nameKey: 'testimonials.alana.name', roleKey: 'testimonials.alana.role', linkedInUrl: 'https://www.linkedin.com/in/alana-souza/' },
  ];

  return (
    <section className="py-24 bg-card/30 backdrop-blur-sm border-y border-primary/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl tracking-tight font-semibold text-foreground mb-3">{t('testimonials.title')}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-4" />
          <p className="text-lg text-foreground/70 leading-relaxed max-w-2xl mx-auto">{t('testimonials.subtitle')}</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="group bg-card/50 backdrop-blur-sm border border-primary/15 p-8 rounded-xl shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-200 hover:-translate-y-1">
              <div className="mb-6">
                <div className="text-primary/40 text-4xl leading-none mb-3">"</div>
                <p className="text-base text-foreground/90 leading-relaxed italic">{t(testimonial.quoteKey)}</p>
              </div>
              <div className="flex items-start gap-4 pt-6 border-t border-border/50">
                <div className="flex-1 min-w-0">
                  <a href={testimonial.linkedInUrl} target="_blank" rel="noopener noreferrer"
                    className="font-semibold text-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5 group/link">
                    {t(testimonial.nameKey)}
                    <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                  </a>
                  <p className="text-sm text-foreground/60 mt-0.5">{t(testimonial.roleKey)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
