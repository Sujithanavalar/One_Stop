import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    TrendingUp,
    ChevronRight,
    ArrowLeft,
    Target,
    Zap,
    Lock,
    Calendar,
    Award
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';
const CreditJourney = () => {
    const navigate = useNavigate();
    const { score } = useAppStore();
    const { t } = useTranslation();
    React.useEffect(() => {
        if (!score) {
            navigate('/score-dashboard');
        }
    }, [score, navigate]);

    if (!score) return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-mahogany">
            <Zap size={40} className="text-garnet animate-pulse mb-4" />
            <p className="text-silk font-bold">Loading Path...</p>
        </div>
    );

    const currentScore = score.total;
    const projections = [
        { day: 0, score: currentScore, loan: 50000, label: 'Today', status: 'active' },
        { day: 30, score: currentScore + 45, loan: 150000, label: 'Mo 1', status: 'pending' },
        { day: 60, score: currentScore + 92, loan: 350000, label: 'Mo 2', status: 'pending' },
        { day: 90, score: currentScore + 140, loan: 1000000, label: 'Mo 3', status: 'pending' }
    ];
    const maxScore = 900;
    const padding = 40;
    const width = 400;
    const height = 200;
    const points = projections.map((p, i) => {
        const x = padding + (i * (width - padding * 2) / (projections.length - 1));
        const y = height - padding - ((p.score / maxScore) * (height - padding * 2));
        return `${x},${y}`;
    }).join(' ');
    return (
        <div className="flex flex-col min-h-screen bg-mahogany pb-24 text-silk">
            <TopBar title="Credit Journey" showBack={true} />

            <div className="px-6 py-6 overflow-y-auto">
                <div className="mb-8 animate-fade-up">
                    <h2 className="text-2xl font-display font-black brightness-110 tracking-tight">Your 90-Day Path</h2>
                    <p className="text-muted text-sm font-medium italic opacity-80 leading-relaxed mt-2">
                        Visualizing your financial growth milestones.
                    </p>
                </div>
                <div className="bg-dark/40 border border-border p-6 rounded-card mb-8 animate-fade-up delay-100 overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                        <div className="text-[10px] font-black uppercase tracking-widest text-muted">90-Day Score Forecast</div>
                        <div className="flex items-center gap-2 text-emerald-500 font-bold text-xs">
                            <TrendingUp size={14} /> +31% Grow
                        </div>
                    </div>

                    <div className="relative h-[250px] w-full flex items-center justify-center">
                        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full drop-shadow-2xl overflow-visible">
                            {/* Grid Lines */}
                            {[0, 1, 2, 3].map(i => (
                                <line
                                    key={i}
                                    x1={padding}
                                    y1={padding + (i * (height - padding * 2) / 3)}
                                    x2={width - padding}
                                    y2={padding + (i * (height - padding * 2) / 3)}
                                    stroke="rgba(255,255,255,0.05)"
                                    strokeWidth="1"
                                />
                            ))}
                            <polyline
                                fill="none"
                                stroke="url(#gradient)"
                                strokeWidth="6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                points={points}
                                className="animate-draw"
                                style={{ strokeDasharray: 1000, strokeDashoffset: 1000 }}
                            />
                            {projections.map((p, i) => {
                                const x = padding + (i * (width - padding * 2) / (projections.length - 1));
                                const y = height - padding - ((p.score / maxScore) * (height - padding * 2));
                                return (
                                    <g key={i}>
                                        <circle cx={x} cy={y} r="8" fill="#1A1A1A" stroke={i === 0 ? "#C41E3A" : "rgba(255,255,255,0.2)"} strokeWidth="2" />
                                        {i === projections.length - 1 && (
                                            <circle cx={x} cy={y} r="4" fill="#C41E3A" className="animate-ping" />
                                        )}
                                        <text x={x} y={y - 15} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">{p.score}</text>
                                    </g>
                                );
                            })}
                            <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#C41E3A" />
                                    <stop offset="100%" stopColor="#E6C9A8" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className="absolute bottom-0 left-0 right-0 flex justify-between px-10">
                            {projections.map((p, i) => (
                                <span key={i} className="text-[8px] font-black uppercase text-muted tracking-widest">{p.label}</span>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="space-y-4 animate-fade-up delay-150">
                    <div className="text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-4">Upcoming Milestones</div>
                    {projections.slice(1).map((p, idx) => (
                        <div key={idx} className="bg-dark/40 border border-border p-5 rounded-card flex items-center justify-between group">
                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 rounded-xl bg-mahogany border border-border flex flex-col items-center justify-center">
                                    <Calendar size={16} className="text-garnet mb-0.5" />
                                    <span className="text-[7px] font-black uppercase tracking-tighter text-muted">{p.day} Days</span>
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-silk mb-1">Unlock ₹{p.loan.toLocaleString()}</h4>
                                    <div className="flex items-center gap-2">
                                        <Target size={12} className="text-muted" />
                                        <span className="text-[9px] font-bold text-muted/60 tracking-wide">Target Score: {p.score}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-mahogany/50 border border-border/50 p-2 rounded-lg opacity-40">
                                <Lock size={16} />
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-8 p-6 bg-garnet/5 border border-garnet/10 rounded-card animate-fade-up delay-200">
                    <div className="flex gap-4">
                        <Award size={24} className="text-garnet shrink-0" />
                        <div>
                            <h3 className="text-sm font-bold text-silk mb-2">Prime Lender Access</h3>
                            <p className="text-[11px] font-medium leading-relaxed opacity-70">
                                At a score of 700+, you qualify for NABARD-backed SHG interest subvention (effectively 4% interest per annum).
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes draw {
          to { stroke-dashoffset: 0; }
        }
        .animate-draw {
          animation: draw 2s ease-out forwards;
        }
      `}} />
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-mahogany/80 backdrop-blur-xl border-t border-border z-20">
                <button
                    onClick={() => navigate(-1)}
                    className="w-full py-5 bg-dark border border-border text-silk font-bold text-lg rounded-button shadow-xl active:scale-95 transition-all duration-300 flex items-center justify-center gap-3"
                >
                    <ArrowLeft size={20} /> Back to Dashboard
                </button>
            </div>
        </div>
    );
};
export default CreditJourney;
