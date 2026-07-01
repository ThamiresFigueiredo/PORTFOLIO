import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAccess } from '../context/AccessContext';
import { PasswordModal } from '../components/PasswordModal';
import { CaseStudies } from '../components/CaseStudies';

export function PortfolioAccess() {
  const { isAuthenticated, setPendingRoute } = useAccess();
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const routeState = location.state as { from?: string } | null;

  useEffect(() => {
    if (!isAuthenticated) {
      if (routeState?.from) setPendingRoute(routeState.from);
      setShowModal(true);
    }
  }, [isAuthenticated, routeState?.from, setPendingRoute]);

  const handleModalClose = () => {
    if (!isAuthenticated) navigate('/');
    else setShowModal(false);
  };

  if (!isAuthenticated) {
    return <PasswordModal isOpen={showModal} onClose={handleModalClose} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <CaseStudies />
    </div>
  );
}
