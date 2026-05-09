import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';
import { TrendingUp, ArrowUpRight, Zap, History, User, PiggyBank, Shield } from 'lucide-react';

const Slider = ({ label, value, min, max, step, storeKey, unit = "", onSliderChange }: any) => (
  <div className="bg-dark/40 backdrop-blur-md p-5 rounded-card border border-border mb-5 group hover:border-garnet/30 transition-all">
    <div className="flex justify-between items-center mb-4">
      <label className="text-[10px] font-black text-muted uppercase tracking-[0.2em]">{label}</label>
      <div className="text-silk font-bold text-sm">{unit}{value}</div>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onSliderChange(storeKey, parseInt(e.target.value))}
      className="w-full h-1.5 bg-mahogany rounded-full appearance-none cursor-pointer accent-garnet"
    />
  </div>
);

const Simulator = () => {
  const navigate = useNavigate();
  const { profile, score, updateSlider } = useAppStore();
  const { t } = useTranslation();

  React.useEffect(() => {
    if (!profile || !score) {
      navigate('/score-dashboard');
    }
  }, [profile, score, navigate]);

  if (!profile || !score) return null;

  return (
    <div className="flex flex-col min-h-screen bg-mahogany pb-24">
      <TopBar title={t('simulator')} showBack={true} />

      <div className="sticky top-16 z-20 bg-mahogany/90 backdrop-blur-xl px-6 py-5 border-b border-border shadow-mahogany animate-fade-down">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-display font-black text-silk tracking-tight">Live Score</h2>
            <div className="flex items-center text-[8px] font-black text-emerald-500 uppercase tracking-[0.2em] mt-0.5">
              <TrendingUp size={10} className="mr-1" /> Potential: {score.total + 45}
            </div>
          </div>
          <div className="text-4xl font-display font-black text-garnet drop-shadow-garnet">
            {score.total}
          </div>
        </div>
      </div>

      <div className="px-6 py-8 overflow-y-auto">
        <div className="mb-10 animate-fade-up">
          <p className="text-muted text-[10px] font-black uppercase tracking-[0.2em] mb-1">Impact Analysis</p>
          <h3 className="text-2xl font-display font-black text-silk leading-tight">{t('tellWork')}</h3>
        </div>

        <Slider label={t('weeklySavings')} value={profile.weeklySavings} min={100} max={2000} step={50} unit="₹" storeKey="weeklySavings" onSliderChange={updateSlider} />
        <Slider label={t('shgMembership')} value={profile.shgMonths} min={0} max={60} step={1} unit="Mo " storeKey="shgMonths" onSliderChange={updateSlider} />
        <Slider label={t('chitFund')} value={profile.chitFundCycles} min={0} max={10} step={1} storeKey="chitFundCycles" onSliderChange={updateSlider} />

        <div className="mt-8 p-6 bg-dark rounded-panel border border-garnet/30 animate-fade-up">
          <div className="flex items-start gap-4">
            <div className="bg-garnet/20 p-3 rounded-lg">
              <ArrowUpRight size={24} className="text-garnet" />
            </div>
            <div>
              <h4 className="text-silk font-bold mb-1 tracking-tight">Grow Your Shakti</h4>
              <p className="text-muted text-[10px] leading-relaxed uppercase tracking-wider font-medium">
                Increasing savings to ₹500/week adds +15 points.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Simulator;
