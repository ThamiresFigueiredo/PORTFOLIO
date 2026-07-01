import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { createBrowserRouter, Navigate, useLocation } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { Home } from './pages/Home';
import { PortfolioAccess } from './pages/PortfolioAccess';
import { CaseStudyPixIdentity } from './pages/case-studies/CaseStudyPixIdentity';
import { CaseStudyKYC } from './pages/case-studies/CaseStudyKYC';
import { CaseStudyMFA } from './pages/case-studies/CaseStudyMFA';
import { CaseStudyAntifraud } from './pages/case-studies/CaseStudyAntifraud';
import { CaseStudyAIKYC } from './pages/case-studies/CaseStudyAIKYC';
import { CaseStudyAIMCP } from './pages/case-studies/CaseStudyAIMCP';
import { ProductIW } from './pages/products/ProductIW';
import { ProductMobile } from './pages/products/ProductMobile';
import { ProductBGE } from './pages/products/ProductBGE';
import { ProductAarinmin } from './pages/products/ProductAarinmin';
import { ProductKYC } from './pages/products/ProductKYC';
import { ProductSLC } from './pages/products/ProductSLC';
import { ProductSubacquiring } from './pages/products/ProductSubacquiring';
import { ProductPix } from './pages/products/ProductPix';
import { ProductExternalIntegrations } from './pages/products/ProductExternalIntegrations';
import { useAccess } from './context/AccessContext';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, setPendingRoute } = useAccess();
  const location = useLocation();
  const requestedRoute = `${location.pathname}${location.search}${location.hash}`;

  useEffect(() => {
    if (!isAuthenticated) setPendingRoute(requestedRoute);
  }, [isAuthenticated, requestedRoute, setPendingRoute]);

  if (!isAuthenticated) {
    return <Navigate to="/portfolio-access" replace state={{ from: requestedRoute }} />;
  }
  return children;
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: 'portfolio-access', Component: PortfolioAccess },
      { path: 'products/iw', element: <ProtectedRoute><ProductIW /></ProtectedRoute> },
      { path: 'products/mobile', element: <ProtectedRoute><ProductMobile /></ProtectedRoute> },
      { path: 'products/bge', element: <ProtectedRoute><ProductBGE /></ProtectedRoute> },
      { path: 'products/aarinmin', element: <ProtectedRoute><ProductAarinmin /></ProtectedRoute> },
      { path: 'products/kyc', element: <ProtectedRoute><ProductKYC /></ProtectedRoute> },
      { path: 'products/slc', element: <ProtectedRoute><ProductSLC /></ProtectedRoute> },
      { path: 'products/subacquiring', element: <ProtectedRoute><ProductSubacquiring /></ProtectedRoute> },
      { path: 'products/pix', element: <ProtectedRoute><ProductPix /></ProtectedRoute> },
      { path: 'products/external-integrations', element: <ProtectedRoute><ProductExternalIntegrations /></ProtectedRoute> },
      { path: 'case-study/pix-identity', element: <ProtectedRoute><CaseStudyPixIdentity /></ProtectedRoute> },
      { path: 'case-study/kyc-decoupling', element: <ProtectedRoute><CaseStudyKYC /></ProtectedRoute> },
      { path: 'case-study/mfa-platform', element: <ProtectedRoute><CaseStudyMFA /></ProtectedRoute> },
      { path: 'case-study/antifraud-platform', element: <ProtectedRoute><CaseStudyAntifraud /></ProtectedRoute> },
      { path: 'case-study/ai-kyc-document-analysis', element: <ProtectedRoute><CaseStudyAIKYC /></ProtectedRoute> },
      { path: 'case-study/ai-mcp-infrastructure', element: <ProtectedRoute><CaseStudyAIMCP /></ProtectedRoute> },
    ],
  },
]);
