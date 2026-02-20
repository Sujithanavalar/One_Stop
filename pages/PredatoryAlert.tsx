
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    AlertTriangle,
    ShieldCheck,
    Info,
    ArrowLeft,
    ChevronRight,
    TrendingUp,
    Landmark,
    Scale,
    Users
} from 'lucide-react';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';

const RiskBadge = ({ risk }: { risk: string }) => {
    const styles: Record<string, string> = {
        red: 'bg-garnet/20 text-garnet border-garnet/30',
        yellow: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
        green: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
    };
    const labels: Record<string, string> = {
        red: 'Predatory (High Risk)',
        yellow: 'Questionable (Caution)',
        green: 'Regulated / Fair'
    };
    return (
        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${styles[risk]}`}>
            {labels[risk]}
        </span>
    );
};

const PredatoryAlert = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [interestRate, setInterestRate] = useState<number>(24);
    const [loanAmount, setLoanAmount] = useState<number>(10000);

    const getRiskLevel = (rate: number) => {
        if (rate >= 36) return 'red';
        if (rate >= 26) return 'yellow';
        return 'green';
    };

    const risk = getRiskLevel(interestRate);

    return (
        <div className="flex flex-col min-h-screen bg-mahogany pb-24 text-silk">
            <TopBar title="Lender Alert" />

            <div className="px-6 py-6 overflow-y-auto">
                <div className="mb-8 animate-fade-up">
                    <h2 className="text-2xl font-display font-black brightness-110 tracking-tight">Predatory Alert</h2>
                    <p className="text-muted text-sm font-medium italic opacity-80 leading-relaxed mt-2">
                        Compare private offers with RBI regulated standards.
                    </p>
                </div>

                {/* Input Card */}
                <div className="bg-dark/40 border border-border p-6 rounded-card mb-8 animate-fade-up delay-100">
                    <div className="mb-6">
                        <div className="flex justify-between items-end mb-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted">Offered Interest Rate (Annual)</label>
                            <span className="text-2xl font-display font-black text-silk">{interestRate}%</span>
                        </div>
                        <input
                            type="range"
                            min="5"
                            max="120"
                            step="1"
                            value={interestRate}
                            onChange={(e) => setInterestRate(Number(e.target.value))}
                            className="w-full accent-garnet h-1.5 bg-mahogany rounded-full appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-[8px] font-bold text-muted/40 mt-2 uppercase tracking-tighter">
                            <span>Fair (9-18%)</span>
                            <span>Microfinance (24%)</span>
                            <span>Moneylender (36%+)</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-mahogany/50">
                        <Scale size={20} className="text-garnet shrink-0" />
                        <div>
                            <div className="text-[10px] font-black uppercase text-muted tracking-widest mb-1">RBI Guideline</div>
                            <p className="text-[11px] font-medium leading-relaxed opacity-70">Rates exceeding 36% are often considered predatory under local Money Lending Acts.</p>
                        </div>
                    </div>
                </div>

                {/* Status Card */}
                <div className={`p-6 rounded-card border animate-fade-up delay-150 transition-all duration-500 mb-8 ${risk === 'red' ? 'bg-garnet/10 border-garnet/30 shadow-garnet/10' :
                    risk === 'yellow' ? 'bg-amber-500/10 border-amber-500/30' :
                        'bg-emerald-500/10 border-emerald-500/30'
                    }`}>
                    <div className="flex justify-between items-start mb-6">
                        <div className={`p-3 rounded-xl border ${risk === 'red' ? 'bg-mahogany border-garnet/50 text-garnet' :
                            risk === 'yellow' ? 'bg-mahogany border-amber-500/50 text-amber-500' :
                                'bg-mahogany border-emerald-500/50 text-emerald-500'
                            }`}>
                            {risk === 'red' ? <AlertTriangle size={24} /> : risk === 'yellow' ? <Info size={24} /> : <ShieldCheck size={24} />}
                        </div>
                        <RiskBadge risk={risk} />
                    </div>

                    <h3 className="text-xl font-display font-black mb-2">
                        {risk === 'red' ? 'Extreme Danger Detected' :
                            risk === 'yellow' ? 'Proceed with Caution' :
                                'Standard Market Rate'}
                    </h3>
                    <p className="text-sm font-medium opacity-80 leading-relaxed mb-6">
                        {risk === 'red' ? 'This rate is equivalent to debt-trap lending. You will likely pay back more than triple the original amount over time.' :
                            risk === 'yellow' ? 'This rate is significantly higher than bank loans. Ensure there are no hidden weekly compounding terms.' :
                                'This rate falls within the normal range for micro-loans or SHG-supported credit.'}
                    </p>

                    <button
                        onClick={() => navigate('/calculator')}
                        className="w-full py-4 bg-dark/60 border border-border/50 rounded-lg text-silk font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2"
                    >
                        Run Cost Analysis <TrendingUp size={16} />
                    </button>
                </div>

                {/* Alternatives */}
                <div className="animate-fade-up delay-200">
                    <div className="text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-4">Regulated Alternatives</div>
                    <div className="space-y-4">
                        <div className="bg-dark/40 border border-border p-4 rounded-card flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-mahogany rounded-lg flex items-center justify-center border border-border">
                                    <Landmark size={18} className="text-garnet" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold">Mudra (Shishu)</h4>
                                    <p className="text-[10px] text-emerald-500 font-bold">9% - 12% APR</p>
                                </div>
                            </div>
                            <ChevronRight size={18} className="text-muted" />
                        </div>
                        <div className="bg-dark/40 border border-border p-4 rounded-card flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-mahogany rounded-lg flex items-center justify-center border border-border">
                                    <Users size={18} className="text-silk" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold">SHG-Bank Linkage</h4>
                                    <p className="text-[10px] text-emerald-500 font-bold">7% - 10% APR</p>
                                </div>
                            </div>
                            <ChevronRight size={18} className="text-muted" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-6 bg-mahogany/80 backdrop-blur-xl border-t border-border z-20">
                <button
                    onClick={() => navigate(-1)}
                    className="w-full py-5 bg-dark border border-border text-silk font-bold text-lg rounded-button shadow-xl active:scale-95 transition-all duration-300 flex items-center justify-center gap-3"
                >
                    <ArrowLeft size={20} /> Back
                </button>
            </div>
        </div>
    );
};

export default PredatoryAlert;
