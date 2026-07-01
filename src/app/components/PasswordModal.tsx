import { useState, useEffect, FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAccess } from '../context/AccessContext';
import { useNavigate } from 'react-router';
import { X } from 'lucide-react';

interface PasswordModalProps { isOpen: boolean; onClose: () => void; }

export function PasswordModal({ isOpen, onClose }: PasswordModalProps) {
  const { t } = useLanguage();
  const { authenticate, pendingRoute, setPendingRoute } = useAccess();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => { if (!isOpen) { setPassword(''); setError(''); setIsLoading(false); } }, [isOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); setError(''); setIsLoading(true);
    const isValid = await authenticate(password);
    if (isValid) {
      setTimeout(() => { onClose(); if (pendingRoute) { navigate(pendingRoute); setPendingRoute(null); } }, 300);
    } else { setError(t('access.errorMessage')); setIsLoading(false); setPassword(''); }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm" onClick={onClose}>
      <div className="relative w-full max-w-md bg-card border border-primary/15 rounded-2xl shadow-2xl p-8" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/30">
          <X className="w-5 h-5" />
        </button>
        <div className="mb-6">
          <h2 className="text-2xl text-foreground font-semibold mb-2">{t('access.modalTitle')}</h2>
          <p className="text-foreground/70 leading-relaxed">{t('access.modalSubtitle')}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              placeholder={t('access.passwordPlaceholder')}
              className="w-full px-4 py-3 bg-muted/30 border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              autoFocus disabled={isLoading} />
            {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
          </div>
          <button type="submit" disabled={!password.trim() || isLoading}
            className="w-full px-6 py-3 bg-primary hover:bg-primary-hover text-primary-foreground rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
            {t('access.submitButton')}
          </button>
        </form>
      </div>
    </div>
  );
}
