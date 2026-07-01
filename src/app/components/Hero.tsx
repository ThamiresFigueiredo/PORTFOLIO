import { Linkedin } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useLanguage } from '../context/LanguageContext';

export function Hero() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 w-full relative z-10">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
          <div className="space-y-8">
            <div className="space-y-5">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl tracking-tight font-semibold text-foreground">{t('hero.name')}</h1>
              <p className="text-xl lg:text-2xl text-primary/90 font-medium leading-relaxed">{t('hero.title')}</p>
            </div>
            <p className="text-lg text-foreground/70 leading-relaxed max-w-2xl">{t('hero.description')}</p>
            <div className="flex flex-wrap gap-3 py-2">
              <span className="px-3 py-1.5 bg-primary/10 border border-primary/20 text-primary text-sm font-medium rounded-full">{t('hero.stat1')}</span>
              <span className="px-3 py-1.5 bg-primary/10 border border-primary/20 text-primary text-sm font-medium rounded-full">{t('hero.stat2')}</span>
              <span className="px-3 py-1.5 bg-primary/10 border border-primary/20 text-primary text-sm font-medium rounded-full">{t('hero.stat3')}</span>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <button onClick={() => navigate('/portfolio-access')}
                className="cursor-pointer px-7 py-3.5 bg-primary text-primary-foreground font-medium hover:bg-primary/90 hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-primary/20 rounded-lg">
                {t('hero.viewCaseStudies')}
              </button>
              <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="cursor-pointer px-7 py-3.5 border-2 border-primary/30 text-foreground font-medium hover:border-primary hover:bg-primary/10 hover:scale-[1.02] transition-all duration-200 rounded-lg">
                {t('hero.contact')}
              </button>
            </div>
            <div className="flex gap-4 pt-6 border-t border-border/50">
              <a href="https://www.linkedin.com/in/thamires-figueiredo/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-foreground/80 hover:text-primary transition-colors group">
                <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-72 h-72 lg:w-[380px] lg:h-[380px] rounded-full overflow-hidden border-2 border-primary/20 shadow-2xl shadow-primary/10">
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center">
                <span className="text-6xl text-primary/30">TF</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
