import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    BarChart3,
    Calendar,
    ChevronRight,
    ArrowLeft,
    CloudRain,
    Sparkles,
    ShoppingBag,
    Hammer,
    HelpCircle,
    TrendingUp
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';
const ArchetypeCard = ({ title, active, icon: Icon }: any) => (
    <div className={`p-4 rounded-xl border transition-all duration-500 ${active ? 'bg-garnet/10 border-garnet/30 shadow-garnet/10' : 'bg-dark/20 border-border/30 opacity-40'}`}>
        <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-lg ${active ? 'bg-garnet text-silk' : 'bg-mahogany text-muted'}`}>
                <Icon size={16} />
            </div>
            <h4 className="text-xs font-bold uppercase tracking-widest">{title}</h4>
        </div>
        {active && (
            <p className="text-[10px] font-medium leading-relaxed opacity-70">
                Your income follows a peak-valley pattern typical of {title.toLowerCase()}.
            </p>
        )}
    </div>
);
const IncomeSmoother = () => {
    const navigate = useNavigate();
    const { score } = useAppStore();
    const { t } = useTranslation();

    React.useEffect(() => {
        if (!score) {
            navigate('/score-dashboard');
        }
    }, [score, navigate]);

    if (!score) return null;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const [incomeData, setIncomeData] = useState<number[]>(new Array(12).fill(5000));
    const handleIncomeChange = (idx: number, val: number) => {
        const newData = [...incomeData];
        newData[idx] = val;
        setIncomeData(newData);
    };
    const getArchetype = () => {
        const max = Math.max(...incomeData);
        const min = Math.min(...incomeData);
        const avg = incomeData.reduce((a, b) => a + b, 0) / 12;
        const variance = max - min;
        if (variance > avg * 1.5) return 'Agricultural Seasonal';
        if (variance > avg * 0.8 && (incomeData[9] > avg || incomeData[10] > avg)) return 'Festival Artisan';
        if (variance < avg * 0.3) return 'Daily Wage Irregular';
        return 'Domestic Variable';
    };
    const archetype = getArchetype();
    return (
        <div className="flex flex-col min-h-screen bg-mahogany pb-24 text-silk">
            <TopBar title="Income Smoother" showBack={true} />
            <div className="px-6 py-6 overflow-y-auto">
                <div className="mb-8 animate-fade-up">
                    <h2 className="text-2xl font-display font-black brightness-110 tracking-tight">Seasonal Smoother</h2>
                    <p className="text-muted text-sm font-medium italic opacity-80 leading-relaxed mt-2">
                        Map your 12-month income to unlock tailored credit terms.
                    </p>
                </div>
                <div className="bg-dark/40 border border-border p-6 rounded-card mb-8 animate-fade-up delay-100">
                    <div className="flex justify-between items-end mb-6">
                        <div className="text-[10px] font-black uppercase tracking-widest text-muted">Income Canvas (Annual)</div>
                        <div className="text-xl font-display font-black text-emerald-400">₹{Math.round(incomeData.reduce((a, b) => a + b, 0))}</div>
                    </div>
                    <div className="flex items-end justify-between h-32 gap-1 mb-6">
                        {incomeData.map((val, idx) => {
                            const height = (val / 15000) * 100; // Assuming 15k is max for visual scale
                            return (
                                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                                    <div
                                        className="w-full bg-garnet rounded-t-sm transition-all duration-300 relative group-hover:brightness-125"
                                        style={{ height: `${Math.min(height, 100)}%` }}
                                    >
                                        <input
                                            type="range"
                                            orientation="vertical"
                                            min="0"
                                            max="15000"
                                            step="500"
                                            value={val}
                                            onChange={(e) => handleIncomeChange(idx, Number(e.target.value))}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            style={{ WebkitAppearance: 'slider-vertical' } as any}
                                        />
                                    </div>
                                    <span className="text-[7px] font-black text-muted/60 uppercase">{months[idx]}</span>
                                </div>
                            );
                        })}
                    </div>
                    <div className="p-4 rounded-xl bg-mahogany/50 border border-border/50 flex items-center gap-3">
                        <TrendingUp size={16} className="text-garnet" />
                        <p className="text-[10px] font-medium leading-relaxed opacity-70 italic">
                            Tip: Slide bars up or down to reflect your local harvest or work cycles.
                        </p>
                    </div>
                </div>
                <div className="mb-8 animate-fade-up delay-150">
                    <div className="text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-4">Earnings Archetype</div>
                    <div className="grid grid-cols-2 gap-4">
                        <ArchetypeCard title="Agricultural Seasonal" active={archetype === 'Agricultural Seasonal'} icon={CloudRain} />
                        <ArchetypeCard title="Festival Artisan" active={archetype === 'Festival Artisan'} icon={Sparkles} />
                        <ArchetypeCard title="Domestic Variable" active={archetype === 'Domestic Variable'} icon={ShoppingBag} />
                        <ArchetypeCard title="Daily Wage Irregular" active={archetype === 'Daily Wage Irregular'} icon={Hammer} />
                    </div>
                </div>
                <div className="bg-silk/5 border border-silk/10 p-6 rounded-card animate-fade-up delay-200">
                    <h3 className="text-lg font-display font-black text-silk mb-3">Shakti Credit Impact</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center text-xs">
                            <span className="text-muted font-bold">Resilience Boost</span>
                            <span className="text-emerald-500 font-display font-black">+14 Points</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                            <span className="text-muted font-bold">Grace Period Eligible</span>
                            <span className="text-silk font-display font-black">60 Days</span>
                        </div>
                        <p className="text-[10px] font-medium opacity-60 leading-relaxed italic border-t border-border/30 pt-4">
                            "We recognize that your income isn't monthly. Repayment schedules will be aligned with your peak earning months."
                        </p>
                    </div>
                </div>
            </div>
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-mahogany/80 backdrop-blur-xl border-t border-border z-20">
                <button
                    onClick={() => navigate('/score-dashboard')}
                    className="w-full py-5 bg-garnet text-silk font-bold text-lg rounded-button shadow-xl shadow-garnet/20 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3"
                >
                    Confirm My Profile <ChevronRight size={20} />
                </button>
            </div>
        </div>
    );
};
export default IncomeSmoother;
