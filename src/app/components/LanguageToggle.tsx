import { useLanguage } from '../context/LanguageContext';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="fixed top-6 right-6 z-50 flex items-center gap-2 bg-card/80 backdrop-blur-md border border-primary/20 px-4 py-2.5 shadow-xl shadow-primary/10 rounded-xl">
      <button
        onClick={() => setLanguage('en')}
        className={`cursor-pointer text-sm font-semibold transition-all duration-200 px-3 py-1.5 rounded-lg ${
          language === 'en'
            ? 'text-primary-foreground bg-primary shadow-md shadow-primary/30 scale-105'
            : 'text-foreground/60 hover:text-foreground hover:bg-muted/50 hover:scale-105'
        }`}
      >EN</button>
      <div className="w-px h-5 bg-border/50" />
      <button
        onClick={() => setLanguage('pt')}
        className={`cursor-pointer text-sm font-semibold transition-all duration-200 px-3 py-1.5 rounded-lg ${
          language === 'pt'
            ? 'text-primary-foreground bg-primary shadow-md shadow-primary/30 scale-105'
            : 'text-foreground/60 hover:text-foreground hover:bg-muted/50 hover:scale-105'
        }`}
      >PT</button>
    </div>
  );
}
