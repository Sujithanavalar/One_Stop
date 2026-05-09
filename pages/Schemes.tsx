
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Landmark,
    HardHat,
    HeartPulse,
    Store,
    TrendingUp as TrendingIcon,
    Zap,
    Users,
    Award,
    ChevronRight,
    ShieldCheck,
    AlertCircle,
    Clock
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';

const iconMap: Record<string, any> = {
    Landmark,
    HardHat,
    HeartPulse,
    Store,
    TrendingUp: TrendingIcon,
    Zap,
    Users,
    Award
};

const StatusBadge = ({ status }: { status: string }) => {
    const styles: Record<string, string> = {
        eligible: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
        partial: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
        ineligible: 'bg-garnet/20 text-garnet border-garnet/30'
    };
    return (
        <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest border ${styles[status]}`}>
            {status}
        </span>
    );
};

const Schemes = () => {
    const navigate = useNavigate();
    const { schemes, profile } = useAppStore();
    const { t } = useTranslation();

    if (!schemes || schemes.length === 0) return null;

    return (
        <div className="flex flex-col min-h-screen bg-mahogany pb-24">
            <TopBar title={t('schemes')} showBack={true} />

            <div className="px-6 py-6 overflow-y-auto">
                <div className="mb-8 animate-fade-up">
                    <h2 className="text-2xl font-display font-black text-silk brightness-110 tracking-tight">Scheme Mapper</h2>
                    <p className="text-muted text-sm font-medium tracking-wide italic opacity-80 leading-relaxed">
                        Personalized government support based on your Shakti profile.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    {schemes.map((scheme, idx) => {
                        const Icon = iconMap[scheme.icon] || Landmark;
                        return (
                            <div
                                key={scheme.id}
                                className="bg-dark/40 border border-border rounded-card p-5 animate-fade-up relative overflow-hidden group"
                                style={{ animationDelay: `${idx * 100}ms` }}
                            >
                                {/* Probability Bar bg */}
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-dark/60">
                                    <div
                                        className="h-full bg-garnet transition-all duration-1000"
                                        style={{ width: `${scheme.probability}%` }}
                                    />
                                </div>

                                <div className="flex justify-between items-start mb-4">
                                    <div className="w-12 h-12 bg-mahogany rounded-xl flex items-center justify-center border border-border group-hover:border-garnet/50 transition-colors">
                                        <Icon size={24} className="text-garnet" />
                                    </div>
                                    <div className="text-right">
                                        <StatusBadge status={scheme.status} />
                                        <div className="text-[10px] font-black text-muted mt-2 uppercase tracking-tighter">
                                            Prob: {scheme.probability}%
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <h3 className="text-lg font-display font-black text-silk mb-1">{scheme.name}</h3>
                                    <p className="text-muted text-[10px] font-medium leading-relaxed opacity-70">
                                        {scheme.fullName}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {scheme.benefits.slice(0, 2).map((b, i) => (
                                        <span key={i} className="bg-mahogany px-2 py-1 rounded text-[8px] font-bold text-silk/60 uppercase border border-border/50">
                                            {b}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => navigate(`/schemes/${scheme.id}`)}
                                        className="flex-1 py-3 bg-dark border border-border text-silk font-black text-[10px] uppercase tracking-widest rounded-lg hover:border-garnet/50 transition-all flex items-center justify-center gap-2"
                                    >
                                        Details <ChevronRight size={14} />
                                    </button>
                                    {scheme.status === 'eligible' && (
                                        <a
                                            href={scheme.applyUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 py-3 bg-garnet text-silk font-black text-[10px] uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 shadow-garnet"
                                        >
                                            Apply Now
                                        </a>
                                    )}
                                    {scheme.status === 'partial' && (
                                        <button
                                            onClick={() => navigate(`/gap-analysis/${scheme.id}`)}
                                            className="flex-1 py-3 border border-amber-500/50 text-amber-400 font-black text-[10px] uppercase tracking-widest rounded-lg flex items-center justify-center gap-2"
                                        >
                                            Fix Gaps
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Schemes;
