import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';
import { AlertCircle, TrendingDown, ArrowRight, ShieldCheck, Wallet } from 'lucide-react';
const Calculator = () => {
  const navigate = useNavigate();
  const { profile, score } = useAppStore();
  const { t } = useTranslation();
  const [amount, setAmount] = React.useState(10000);
  const [months, setMonths] = React.useState(12);
  React.useEffect(() => {
    if (!profile || !score) {
      navigate('/score-dashboard');
    }
  }, [profile, score, navigate]);

  if (!profile || !score) return null;
  const lRate = 0.60 / 12;
  const sRate = 0.12 / 12;
  const moneyLenderTotal = amount + (amount * lRate * months);
  const mudraTotal = amount + (amount * sRate * months);
  const savings = moneyLenderTotal - mudraTotal;
  return (
    <div className="flex flex-col min-h-screen bg-mahogany">
      <TopBar title={t('calculator')} showBack={true} />
      <div className="px-6 py-8">
        <h2 className="text-2xl font-display font-black text-silk mb-2 brightness-110 tracking-tight">Debt Trap Escape</h2>
        <p className="text-muted text-sm font-medium tracking-wide italic opacity-80 mb-8">Compare local lenders vs Shakti eligibility.</p>
        <div className="space-y-6 mb-10">
          <div className="bg-dark/40 border border-border p-6 rounded-card">
            <div className="flex justify-between items-center mb-6">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted">Loan Amount</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-sm font-bold">₹</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="bg-mahogany border border-border/50 rounded-lg py-2 pl-7 pr-3 w-32 text-silk font-display font-black text-right focus:border-garnet outline-none transition-all"
                />
              </div>
            </div>
            <input
              type="range"
              min={5000}
              max={100000}
              step={1000}
              value={amount}
              onChange={(e) => setAmount(parseInt(e.target.value))}
              className="w-full h-1.5 bg-mahogany rounded-full appearance-none cursor-pointer accent-garnet mb-8"
            />
            <div className="flex justify-between items-center mb-4">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted">Tenure (Months)</label>
              <div className="text-silk font-display font-black">{months} Mo</div>
            </div>
            <input
              type="range"
              min={3}
              max={36}
              step={3}
              value={months}
              onChange={(e) => setMonths(parseInt(e.target.value))}
              className="w-full h-1.5 bg-mahogany rounded-full appearance-none cursor-pointer accent-silk"
            />
            <div className="flex justify-between mt-2 text-[8px] font-black text-muted/40 uppercase tracking-widest">
              <span>3m</span>
              <span>3y</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-dark p-5 rounded-card border border-border relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-2 opacity-5">
                <TrendingDown size={48} className="text-silk" />
              </div>
              <div className="text-[8px] font-black uppercase tracking-widest text-muted mb-2">Private Lender</div>
              <div className="text-xl font-display font-black text-velvet mb-1">₹{moneyLenderTotal.toLocaleString()}</div>
              <div className="text-[10px] font-bold text-velvet opacity-60">60% {t('cost')}</div>
            </div>

            <div className="bg-garnet/20 p-5 rounded-card border border-garnet/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <ShieldCheck size={48} className="text-garnet" />
              </div>
              <div className="text-[8px] font-black uppercase tracking-widest text-garnet mb-2">Shakti Eligible</div>
              <div className="text-xl font-display font-black text-silk mb-1">₹{mudraTotal.toLocaleString()}</div>
              <div className="text-[10px] font-bold text-silk opacity-60">12% {t('cost')}</div>
            </div>
          </div>

          <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-panel animate-fade-up">
            <div className="flex items-start gap-4">
              <div className="bg-emerald-500/20 p-3 rounded-lg">
                <Wallet size={24} className="text-emerald-500" />
              </div>
              <div>
                <h4 className="text-emerald-500 font-bold mb-1 tracking-tight">Potential Savings</h4>
                <p className="text-silk font-display font-black text-2xl tracking-tight mb-1">₹{savings.toLocaleString()}</p>
                <p className="text-muted text-[10px] leading-relaxed uppercase tracking-wider font-medium">Enough to pay for 1 year of child's education.</p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate('/roadmap')}
          className="w-full py-5 bg-dark border border-border text-silk font-bold text-lg rounded-button flex items-center justify-center gap-3 active:scale-95 transition-all duration-300 group"
        >
          {t('roadmap')}
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
export default Calculator;
