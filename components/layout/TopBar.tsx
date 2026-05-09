import React from 'react';
import { ChevronLeft, Lock, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../utils/translations';
import { useAppStore } from '../../store/useAppStore';

interface TopBarProps {
  title: string;
  showBack?: boolean;
}

const TopBar: React.FC<TopBarProps> = ({ title, showBack = true }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const logout = useAppStore((state) => state.logout);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/register');
    }
  };

  return (
    <div className="sticky top-0 z-50 flex items-center justify-between h-16 px-4 bg-mahogany/90 backdrop-blur-md border-b border-border shadow-mahogany">
      <div className="flex items-center">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-10 h-10 -ml-2 transition-all rounded-full active:bg-dark hover:bg-dark group"
            aria-label="Go back"
          >
            <ChevronLeft size={24} className="text-silk group-hover:text-garnet transition-colors" />
          </button>
        )}
        <button
          onClick={() => navigate('/landing')}
          className="ml-2 text-lg font-display text-silk font-bold truncate tracking-tight hover:text-garnet transition-colors"
        >
          {title}
        </button>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate('/privacy-settings')}
          className="flex items-center px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full bg-velvet/20 text-velvet border border-velvet/30 active:scale-95 transition-all"
        >
          <Lock size={12} className="mr-1.5" />
          {t('private')}
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center justify-center w-8 h-8 rounded-full bg-dark/60 border border-border hover:border-garnet/50 active:scale-95 transition-all group"
          aria-label="Logout"
        >
          <LogOut size={14} className="text-muted group-hover:text-garnet transition-colors" />
        </button>
      </div>
    </div>
  );
};

export default TopBar;
