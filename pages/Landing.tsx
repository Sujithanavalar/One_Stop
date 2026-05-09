import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import {
  Sparkles,
  ShieldCheck,
  ChevronRight,
  Users,
  Award,
  Zap
} from 'lucide-react';



const Landing = () => {
  const navigate = useNavigate();
  const setMode = useAppStore((state) => state.setMode);
  const { t } = useTranslation();
  const handleStart = (mode: 'individual' | 'group') => {
    setMode(mode);
    if (mode === 'group') {
      navigate('/shg-dashboard');
    } else {
      navigate('/score-dashboard');
    }
  };
  return (
    <div className="flex flex-col min-h-screen bg-mahogany overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative pt-16 px-6 pb-12">
        <div className="absolute top-0 right-0 w-64 h-64 bg-garnet/10 rounded-full blur-[100px] -mr-32 -mt-32 animate-pulse" />

        <div className="flex items-center gap-2 mb-8 animate-fade-up">
          <div className="w-8 h-8 bg-garnet rounded-lg flex items-center justify-center shadow-lg shadow-garnet/20">
            <Sparkles size={16} className="text-silk" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-silk/60">OneStop Shakti</span>
        </div>
        <h1 className="text-4xl font-display font-black text-silk leading-[1.1] mb-6 animate-fade-up brightness-110">
          {t('tagline')}
        </h1>
        <div className="flex items-center gap-4 animate-fade-up delay-100">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-mahogany bg-dark flex items-center justify-center overflow-hidden">
                <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="user" className="w-full h-full object-cover opacity-80" />
              </div>
            ))}
          </div>
          <p className="text-muted text-xs font-medium">
            <span className="text-silk font-bold">12k+</span> {t('women')}
          </p>
        </div>
      </div>
      {/* Main Actions */}
      <div className="flex-1 px-6 space-y-5 animate-fade-up delay-200">
        <button
          onClick={() => handleStart('individual')}
          className="w-full group relative overflow-hidden bg-garnet p-8 rounded-panel shadow-garnet transition-all active:scale-95 duration-500"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-700">
            <ShieldCheck size={120} />
          </div>
          <div className="relative z-10 flex flex-col items-start gap-4">
            <div className="bg-silk/10 p-2 rounded-lg backdrop-blur-md">
              <ChevronRight size={24} className="text-silk" />
            </div>
            <div className="text-left">
              <h3 className="text-2xl font-display font-black text-silk mb-1 tracking-tight">{t('checkScore')}</h3>
              <p className="text-silk/70 text-xs font-bold uppercase tracking-widest">{t('free')} • 2 {t('minutes') || 'Min'}</p>
            </div>
          </div>
        </button>
        <button
          onClick={() => handleStart('group')}
          className="w-full group relative overflow-hidden bg-dark/60 backdrop-blur-md border border-border p-8 rounded-panel transition-all active:scale-95 hover:border-garnet/30"
        >
          <div className="relative z-10 flex flex-col items-start gap-4">
            <div className="bg-mahogany p-2 rounded-lg border border-border/50">
              <Users size={24} className="text-garnet" />
            </div>
            <div className="text-left">
              <h3 className="text-2xl font-display font-black text-silk mb-1 tracking-tight">{t('manageGroup')}</h3>
              <p className="text-muted text-xs font-bold uppercase tracking-widest">SHG & Enterprise</p>
            </div>
          </div>
        </button>
      </div>
      {/* Trust Badges */}
      <div className="px-6 py-12 flex justify-around items-center opacity-40 grayscale animate-fade-up delay-300">
        <div className="flex flex-col items-center gap-1">
          <Award size={20} className="text-silk" />
          <span className="text-[8px] font-black uppercase tracking-[0.2em] text-silk">{t('schemes')}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Zap size={20} className="text-silk" />
          <span className="text-[8px] font-black uppercase tracking-[0.2em] text-silk">Growth</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <ShieldCheck size={20} className="text-silk" />
          <span className="text-[8px] font-black uppercase tracking-[0.2em] text-silk">{t('private')}</span>
        </div>
      </div>


    </div>
  );
};
export default Landing;
