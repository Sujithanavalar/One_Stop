
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    AlertCircle,
    MapPin,
    Clock,
    CheckCircle2,
    ArrowLeft,
    ChevronRight,
    Info,
    DollarSign,
    Download
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';

const GapAnalyzer = () => {
    const { schemeId } = useParams();
    const navigate = useNavigate();
    const { schemes } = useAppStore();
    const { t } = useTranslation();

    const scheme = schemes.find(s => s.id === schemeId);

    if (!scheme) return null;

    const missingDocs = scheme.requirements.filter(r => !r.met);
    const completedDocs = scheme.requirements.filter(r => r.met);

    return (
        <div className="flex flex-col min-h-screen bg-mahogany pb-24">
            <TopBar title="Gap Analysis" />

            <div className="px-6 py-6">
                <div className="mb-8 animate-fade-up">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="px-2 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded text-[8px] font-black uppercase tracking-widest">
                            Gaps Detected
                        </div>
                        <h3 className="text-silk/60 text-[10px] font-black uppercase tracking-widest">{scheme.name}</h3>
                    </div>
                    <h2 className="text-2xl font-display font-black text-silk brightness-110 tracking-tight">Missing Requirements</h2>
                    <p className="text-muted text-sm font-medium italic opacity-80 leading-relaxed mt-2">
                        Complete these steps to unlock this scheme.
                    </p>
                </div>

                {/* Completion Progress */}
                <div className="bg-dark/40 border border-border p-5 rounded-card mb-8">
                    <div className="flex justify-between items-end mb-2">
                        <div className="text-[10px] font-black text-muted uppercase tracking-widest">Readiness Score</div>
                        <div className="text-xl font-display font-black text-silk">{Math.round((completedDocs.length / scheme.requirements.length) * 100)}%</div>
                    </div>
                    <div className="h-2 bg-mahogany rounded-full overflow-hidden border border-border/30">
                        <div
                            className="h-full bg-emerald-500 transition-all duration-1000"
                            style={{ width: `${(completedDocs.length / scheme.requirements.length) * 100}%` }}
                        />
                    </div>
                </div>

                <div className="space-y-6">
                    {missingDocs.map((req, idx) => (
                        <div
                            key={req.id}
                            className="bg-dark/40 border-l-4 border-l-amber-500 border-border rounded-r-card p-5 animate-fade-up"
                            style={{ animationDelay: `${idx * 150}ms` }}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">
                                        <AlertCircle size={16} className="text-amber-500" />
                                    </div>
                                    <h4 className="text-silk font-bold text-sm">{req.label}</h4>
                                </div>
                                {req.fees !== undefined && (
                                    <div className="text-[10px] font-black text-muted">
                                        {req.fees === 0 ? 'FREE' : `₹${req.fees}`}
                                    </div>
                                )}
                            </div>

                            <div className="space-y-4 mb-6">
                                <div className="flex gap-3">
                                    <MapPin size={14} className="text-garnet shrink-0 mt-0.5" />
                                    <div>
                                        <div className="text-[8px] font-black text-muted uppercase tracking-widest mb-1">Where to get</div>
                                        <p className="text-[11px] text-silk/80 font-medium leading-relaxed">{req.howToGet}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex gap-3">
                                        <Clock size={14} className="text-silk shrink-0 mt-0.5 opacity-50" />
                                        <div>
                                            <div className="text-[8px] font-black text-muted uppercase tracking-widest mb-1">Est. Time</div>
                                            <p className="text-[11px] text-silk font-bold">{req.estimatedTime || '7-10 Days'}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <Info size={14} className="text-silk shrink-0 mt-0.5 opacity-50" />
                                        <div>
                                            <div className="text-[8px] font-black text-muted uppercase tracking-widest mb-1">Authority</div>
                                            <p className="text-[11px] text-silk font-bold">{req.authority || 'District Office'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => navigate('/service-centers')}
                                className="w-full py-3 bg-mahogany border border-border rounded-lg text-silk font-black text-[9px] uppercase tracking-widest flex items-center justify-center gap-2 hover:border-garnet/30 transition-all"
                            >
                                Find Nearest Center <MapPin size={12} />
                            </button>
                        </div>
                    ))}

                    {completedDocs.length > 0 && (
                        <div className="mt-10">
                            <h3 className="text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-4">Met Requirements</h3>
                            <div className="space-y-3">
                                {completedDocs.map(req => (
                                    <div key={req.id} className="flex items-center justify-between p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-card opacity-60">
                                        <div className="flex items-center gap-3">
                                            <CheckCircle2 size={16} className="text-emerald-500" />
                                            <span className="text-silk font-bold text-xs">{req.label}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-6 bg-mahogany/80 backdrop-blur-xl border-t border-border z-20">
                <button
                    onClick={() => navigate('/schemes')}
                    className="w-full py-5 bg-dark border border-border text-silk font-bold text-lg rounded-button shadow-xl active:scale-95 transition-all duration-300 flex items-center justify-center gap-3"
                >
                    <ArrowLeft size={20} /> Back to Schemes
                </button>
            </div>
        </div>
    );
};

export default GapAnalyzer;
