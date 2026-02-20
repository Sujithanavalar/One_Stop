import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';

const ProfileConfirm = () => {
  const navigate = useNavigate();
  const { profile, computeScore } = useAppStore();
  const { t } = useTranslation();

  useEffect(() => {
    if (!profile) {
      navigate('/');
      return;
    }
    computeScore();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!profile) return null;

  const labelMap = {
    name: t('fullName'),
    workType: t('workType'),
    weeklySavings: t('weeklySavings'),
    shgMonths: t('shgMembership'),
    chitFundCycles: t('chitFund'),
    informalDebt: t('informalDebt')
  };

  return (
    <div className="flex flex-col min-h-screen bg-mahogany">
      <TopBar title={t('verifyDetails')} />

      <div className="flex-1 px-6 py-8 pb-32">
        <div className="mb-10 animate-fade-up">
          <h2 className="text-2xl font-display font-black text-silk mb-2 brightness-110 tracking-tight">{t('verifyDetails')}</h2>
          <p className="text-muted text-sm font-medium tracking-wide italic opacity-80">This data creates your Shakti Score.</p>
        </div>

        <div className="space-y-4 animate-fade-up delay-100">
          {Object.entries(labelMap).map(([key, label]) => (
            <div key={key} className="bg-dark/40 backdrop-blur-md border border-border p-5 rounded-card flex justify-between items-center group hover:border-garnet/30 transition-all">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted">{label}</span>
              <span className="text-silk font-bold text-sm tracking-tight">
                {key === 'weeklySavings' || key === 'informalDebt' ? `₹${(profile as any)[key]}` : (profile as any)[key]}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-mahogany via-mahogany to-transparent">
        <button
          onClick={() => navigate('/score-dashboard')}
          className="w-full py-5 bg-garnet text-silk font-bold text-lg rounded-button shadow-garnet flex items-center justify-center gap-3 active:scale-95 transition-all duration-300 group"
        >
          {t('confirmScore')}
          <CheckCircle2 size={20} className="group-hover:scale-110 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default ProfileConfirm;
