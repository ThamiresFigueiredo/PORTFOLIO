import { createContext, useContext, useState, ReactNode } from 'react';

interface AccessContextType {
  isAuthenticated: boolean;
  authenticate: (password: string) => Promise<boolean>;
  pendingRoute: string | null;
  setPendingRoute: (route: string | null) => void;
}

const AccessContext = createContext<AccessContextType | undefined>(undefined);

const PASSWORD_HASH_PARTS = [
  'ccd8358688079f60',
  'ab7094839780c6df',
  '50f1b830984bb5d7',
  '297170acfa3f0919',
] as const;
const PASSWORD_HASH = PASSWORD_HASH_PARTS.join('');

async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export function AccessProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    sessionStorage.getItem('portfolio_access') === 'granted'
  );
  const [pendingRoute, setPendingRoute] = useState<string | null>(null);

  const authenticate = async (password: string): Promise<boolean> => {
    const inputHash = await hashPassword(password);
    if (inputHash === PASSWORD_HASH) {
      setIsAuthenticated(true);
      sessionStorage.setItem('portfolio_access', 'granted');
      return true;
    }
    return false;
  };

  return (
    <AccessContext.Provider value={{ isAuthenticated, authenticate, pendingRoute, setPendingRoute }}>
      {children}
    </AccessContext.Provider>
  );
}

export function useAccess() {
  const context = useContext(AccessContext);
  if (!context) throw new Error('useAccess must be used within AccessProvider');
  return context;
}
