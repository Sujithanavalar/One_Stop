import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ChevronRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';
import { Language as LangType } from '../types';
const languages: { id: LangType; native: string; label: string }[] = [
  { id: 'en', native: 'English', label: 'English' },
  { id: 'kn', native: 'ಕನ್ನಡ', label: 'Kannada' },
  { id: 'hi', native: 'हिन्दी', label: 'Hindi' },
  { id: 'ta', native: 'தமிழ்', label: 'Tamil' },
  { id: 'te', native: 'తెలుగు', label: 'Telugu' },
  { id: 'bn', native: 'বাংলা', label: 'Bengali' },
  { id: 'mr', native: 'मराठी', label: 'Marathi' },
];
const Language = () => {
  const navigate = useNavigate();
  const { language, setLanguage, isAuthenticated } = useAppStore();
  const { t } = useTranslation();
  const handleContinue = () => {
    const { profile } = useAppStore.getState();
    if (isAuthenticated) {
      if (!profile) {
        navigate('/profile-form');
      } else {
        navigate('/landing');
      }
    } else {

      navigate('/register');
    }
  };
  return (
    <div className="flex flex-col min-h-screen bg-mahogany">
      <TopBar title={t('chooseLanguage')} showBack={true} />
      <div className="flex-1 px-6 py-10">
        <div className="mb-12 animate-fade-up">
          <h2 className="text-3xl font-display font-black text-silk mb-2 brightness-110 tracking-tight">{t('chooseLanguage')}</h2>
          <p className="text-muted text-sm font-medium tracking-wide italic">Secure. Private. In your voice.</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {languages.map((lang) => (
            <button
              key={lang.id}
              onClick={() => setLanguage(lang.id as any)}
              className={`relative overflow-hidden p-6 rounded-card border-2 transition-all duration-300 active:scale-95 flex flex-col items-center gap-3 text-center ${language === lang.id
                ? 'bg-garnet border-garnet shadow-garnet scale-[1.02] z-10'
                : 'bg-dark/40 border-border hover:border-garnet/30'
                }`}
            >
              {language === lang.id && (
                <div className="absolute top-2 right-2 text-silk/50 animate-fade-in">
                  <CheckCircle size={14} />
                </div>
              )}
              <span className={`text-xl font-display font-black tracking-tight ${language === lang.id ? 'text-silk' : 'text-silk'}`}>
                {lang.native}
              </span>
              <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${language === lang.id ? 'text-silk/60' : 'text-muted'}`}>
                {lang.label}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6 pb-12 animate-fade-up delay-200">
        <button
          onClick={handleContinue}
          className="w-full py-5 bg-garnet text-silk font-bold text-lg rounded-button shadow-garnet flex items-center justify-center gap-3 active:scale-95 transition-all duration-300 group"
        >
          {t('continue')}
          <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
export default Language;
