import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';
import { CheckCircle2, Circle, ArrowRight, Share2, ShieldCheck, Map } from 'lucide-react';

const Roadmap = () => {
  const navigate = useNavigate();
  const { profile, score } = useAppStore();
  const { t } = useTranslation();

  if (!profile || !score) return null;

  const steps = [
    { title: 'Open Savings Account', desc: 'Move informal cash to bank', completed: true, delay: '0.1s' },
    { title: 'Join SHG Network', desc: 'Community guarantee build-up', completed: true, delay: '0.2s' },
    { title: 'Credit Capability Test', desc: 'Score ₹50,000+ Readiness', completed: true, delay: '0.3s' },
    { title: 'Application Process', desc: 'Liaison with Mudra Partner', completed: false, delay: '0.4s' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-mahogany">
      <TopBar title={t('roadmap')} />

      <div className="px-6 py-8 pb-32">
        <div className="mb-10 animate-fade-up">
          <h2 className="text-2xl font-display font-black text-silk mb-2 brightness-110 tracking-tight">{t('roadmap')}</h2>
          <p className="text-muted text-sm font-medium tracking-wide italic opacity-80">Your 60-day path to financial pride.</p>
        </div>

        <div className="relative">
          <div className="absolute left-6 top-8 bottom-8 w-1 bg-dark" />

          <div className="space-y-10">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-6 animate-fade-up" style={{ animationDelay: step.delay }}>
                <div className={`relative z-10 w-12 h-12 rounded-full border-4 border-mahogany flex items-center justify-center ${step.completed ? 'bg-garnet' : 'bg-dark'
                  }`}>
                  {step.completed ? <CheckCircle2 size={24} className="text-silk" /> : <Circle size={24} className="text-muted" />}
                </div>
                <div className={`flex-1 p-6 rounded-card border ${step.completed ? 'bg-dark border-garnet/30' : 'bg-dark/40 border-border opacity-60'
                  }`}>
                  <h4 className={`text-sm font-bold mb-1 tracking-tight ${step.completed ? 'text-silk' : 'text-muted'}`}>{step.title}</h4>
                  <p className="text-[10px] leading-relaxed uppercase tracking-wider font-medium text-muted">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 space-y-4">
          <button
            className="w-full py-5 bg-garnet text-silk font-bold text-lg rounded-button shadow-garnet flex items-center justify-center gap-3 active:scale-95 transition-all duration-300 group"
          >
            Share Roadmap <Share2 size={20} />
          </button>
          <button
            onClick={() => navigate('/score-dashboard')}
            className="w-full py-5 bg-dark border border-border text-silk/60 font-bold text-xs rounded-button uppercase tracking-widest active:scale-95 transition-all duration-300"
          >
            Back to Shakti Score
          </button>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
