import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useAccess } from '../context/AccessContext';

interface ProductCardProps {
  title: string;
  description: string;
  category: 'interface' | 'data-infrastructure';
  link: string;
  onRequestAccess?: () => void;
}

export function ProductCard({ title, description, category, link, onRequestAccess }: ProductCardProps) {
  const navigate = useNavigate();
  const { isAuthenticated, setPendingRoute } = useAccess();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isAuthenticated) { navigate(link); return; }
    setPendingRoute(link);
    onRequestAccess?.();
  };

  return (
    <button onClick={handleClick} data-product-category={category}
      className="group block w-full text-left bg-card border border-primary/15 p-8 rounded-xl shadow-lg hover:shadow-xl hover:border-primary/30 hover:scale-[1.01] transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl text-primary group-hover:text-primary/90 transition-colors">{title}</h3>
        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 flex-shrink-0 mt-1" />
      </div>
      <p className="text-foreground/70 leading-relaxed">{description}</p>
    </button>
  );
}
