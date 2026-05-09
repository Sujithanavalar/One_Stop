import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';
import ScoreGauge from '../components/score/ScoreGauge';
import {
  TrendingUp,
  ShieldCheck,
  Wallet,
  ChevronRight,
  Zap,
  Layout,
  Landmark,
  Calendar,
  Loader2
} from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, desc, path, onNavigate }: any) => (
  <button
    onClick={() => onNavigate(path)}
    className="bg-dark/60 backdrop-blur-md border border-border p-5 rounded-card text-left active:scale-95 transition-all hover:border-garnet/30 group"
  >
    <div className="w-10 h-10 bg-mahogany rounded-lg flex items-center justify-center mb-4 border border-border/50 group-hover:border-garnet/50 transition-colors">
      <Icon size={20} className="text-garnet" />
    </div>
    <h3 className="text-silk font-bold text-sm mb-1 tracking-tight">{title}</h3>
    <p className="text-muted text-[10px] leading-relaxed uppercase tracking-wider font-medium">{desc}</p>
  </button>
);

const ScoreDashboard = () => {
  const navigate = useNavigate();
  const { profile, score } = useAppStore();
  const { t } = useTranslation();

  React.useEffect(() => {
    if (!profile || !score) {
      console.warn('[ScoreDashboard] Missing profile or score, redirecting to /profile-form');
      navigate('/profile-form');
    }
  }, [profile, score, navigate]);

  if (!profile || !score) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-mahogany p-6 text-center">
        <Loader2 size={40} className="text-garnet animate-spin mb-4" />
        <p className="text-silk font-bold">Setting up your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-mahogany pb-24">
      <TopBar title={t('shaktiScore')} showBack={false} />

      <div className="px-6 py-6 overflow-y-auto">
        <div className="mb-6 animate-fade-up">
          <div className="flex justify-between items-center mb-1">
            <p className="text-muted text-[10px] font-black uppercase tracking-[0.2em]">{t('namaste')}, {profile.name}</p>
            <button
              onClick={() => navigate('/profile-form')}
              className="text-[10px] font-black uppercase tracking-[0.2em] text-garnet hover:text-silk transition-colors"
            >
              Edit Profile
            </button>
          </div>
          <button
            onClick={() => navigate('/landing')}
            className="text-2xl font-display font-black text-silk brightness-110 hover:text-garnet transition-colors text-left"
          >
            {t('shaktiScore')}
          </button>
        </div>

        <ScoreGauge score={score.total} tier={score.tier} />

        <div className="mt-8 grid grid-cols-2 gap-4 animate-fade-up delay-100">
          <div className="bg-dark/40 backdrop-blur-md p-5 rounded-card border border-border">
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-2">{t('strengthBreakdown')}</div>
            <div className="space-y-3">
              {[
                { label: 'Savings', val: 85, color: 'bg-emerald-500' },
                { label: 'Community', val: 92, color: 'bg-garnet' },
                { label: 'Consistency', val: 78, color: 'bg-silk' }
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[10px] font-bold text-silk/70 mb-1">
                    <span>{item.label}</span>
                    <span>{item.val}%</span>
                  </div>
                  <div className="h-1 bg-dark rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full transition-all duration-1000`} style={{ width: `${item.val}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-garnet p-5 rounded-card shadow-garnet flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-silk/60 mb-1">{t('eligibleSupport')}</div>
              <div className="text-2xl font-display font-black text-silk tracking-tight">₹10,00,000</div>
            </div>
            <button
              onClick={() => navigate('/schemes')}
              className="flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.2em] text-silk/80 hover:text-silk transition-colors"
            >
              {t('exploreAll')} <ChevronRight size={12} />
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 animate-fade-up delay-200">
          <FeatureCard
            icon={Landmark}
            title={t('schemes')}
            desc="Map your profile to gov schemes"
            path="/schemes"
            onNavigate={navigate}
          />
          <FeatureCard
            icon={TrendingUp}
            title="Credit Journey"
            desc="Visual 90-day score forecast"
            path="/credit-journey"
            onNavigate={navigate}
          />
          <FeatureCard
            icon={Calendar}
            title="Income Smoother"
            desc="Manage seasonal earnings"
            path="/income-smoother"
            onNavigate={navigate}
          />
          <FeatureCard
            icon={Wallet}
            title={t('calculator')}
            desc="Plan your next loan wisely"
            path="/calculator"
            onNavigate={navigate}
          />
          <FeatureCard
            icon={ShieldCheck}
            title="Privacy Dashboard"
            desc="Your data is safe & local"
            path="/privacy-settings"
            onNavigate={navigate}
          />
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-mahogany/90 backdrop-blur-xl border-t border-border flex items-center justify-around px-4 z-40">
        <button className="flex flex-col items-center gap-1 text-garnet">
          <Layout size={20} />
          <span className="text-[8px] font-black uppercase tracking-widest">{t('shaktiScore')}</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-muted" onClick={() => navigate('/simulator')}>
          <TrendingUp size={20} />
          <span className="text-[8px] font-black uppercase tracking-widest">{t('simulator')}</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-muted" onClick={() => navigate('/roadmap')}>
          <ShieldCheck size={20} />
          <span className="text-[8px] font-black uppercase tracking-widest">{t('roadmap')}</span>
        </button>
      </div>
    </div>
  );
};

export default ScoreDashboard;
