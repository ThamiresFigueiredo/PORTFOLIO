import { Outlet } from 'react-router';
import { LanguageProvider } from '../context/LanguageContext';
import { AccessProvider } from '../context/AccessContext';

export function RootLayout() {
  return (
    <LanguageProvider>
      <AccessProvider>
        <Outlet />
      </AccessProvider>
    </LanguageProvider>
  );
}
