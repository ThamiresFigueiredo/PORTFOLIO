import { Linkedin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="py-32 bg-gradient-to-b from-background to-card/30 border-t border-primary/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <div className="space-y-6 mb-14">
          <h2 className="text-4xl lg:text-5xl tracking-tight font-semibold text-foreground">{t('contact.title')}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
        </div>
        <p className="text-xl text-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed">{t('contact.subtitle')}</p>
        <div className="flex justify-center">
          <a href="https://www.linkedin.com/in/thamires-figueiredo/" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 shadow-xl shadow-primary/20 rounded-xl group">
            <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="text-lg">{t('contact.linkedin')}</span>
          </a>
        </div>
        <div className="mt-20 flex justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary/30" />
          <div className="w-2 h-2 rounded-full bg-secondary/30" />
          <div className="w-2 h-2 rounded-full bg-accent/30" />
        </div>
      </div>
    </section>
  );
}
