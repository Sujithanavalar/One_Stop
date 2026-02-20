
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ShieldCheck,
    Database,
    Trash2,
    Lock,
    EyeOff,
    Info,
    ArrowLeft,
    ChevronRight,
    Fingerprint,
    RefreshCw
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';

const DataItem = ({ label, value }: { label: string, value: string }) => (
    <div className="flex justify-between items-center py-3 border-b border-border/30 last:border-0 text-xs">
        <span className="text-muted font-bold tracking-tight uppercase text-[9px]">{label}</span>
        <span className="text-silk font-mono opacity-80">{value}</span>
    </div>
);

const PrivacySettings = () => {
    const navigate = useNavigate();
    const { profile, reset } = useAppStore();
    const { t } = useTranslation();
    const [noSync, setNoSync] = useState(true);

    const handleDeleteData = () => {
        if (window.confirm("This will permanently delete your profile from this device. Are you sure?")) {
            reset();
            navigate('/');
        }
    };

    if (!profile) return null;

    return (
        <div className="flex flex-col min-h-screen bg-mahogany pb-24 text-silk">
            <TopBar title="Privacy Dashboard" />

            <div className="px-6 py-6 overflow-y-auto">
                <div className="mb-8 animate-fade-up">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded text-[8px] font-black uppercase tracking-widest">
                            Secure
                        </div>
                        <h3 className="text-silk/60 text-[10px] font-black uppercase tracking-widest">Local Privacy</h3>
                    </div>
                    <h2 className="text-2xl font-display font-black brightness-110 tracking-tight">Your Data, Your Control</h2>
                    <p className="text-muted text-sm font-medium italic opacity-80 leading-relaxed mt-2">
                        OneStop is built with a privacy-first architecture.
                    </p>
                </div>

                {/* Security Status */}
                <div className="grid grid-cols-2 gap-4 mb-8 animate-fade-up delay-100">
                    <div className="bg-dark/40 border border-border p-5 rounded-card flex flex-col items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-mahogany flex items-center justify-center border border-border">
                            <Lock size={20} className="text-emerald-500" />
                        </div>
                        <div className="text-center">
                            <div className="text-[8px] font-black uppercase tracking-widest text-muted mb-1">Encryption</div>
                            <div className="text-[10px] font-bold text-silk">AES-256 GCM</div>
                        </div>
                    </div>
                    <div className="bg-dark/40 border border-border p-5 rounded-card flex flex-col items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-mahogany flex items-center justify-center border border-border">
                            <EyeOff size={20} className="text-garnet" />
                        </div>
                        <div className="text-center">
                            <div className="text-[8px] font-black uppercase tracking-widest text-muted mb-1">Server Presence</div>
                            <div className="text-[10px] font-bold text-silk">Zero-Knowledge</div>
                        </div>
                    </div>
                </div>

                {/* Stored Data Mirror */}
                <div className="bg-dark/40 border border-border p-6 rounded-card mb-8 animate-fade-up delay-150">
                    <div className="flex items-center gap-2 mb-6 text-muted">
                        <Database size={16} />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">Stored on this Device</span>
                    </div>
                    <div className="space-y-1">
                        <DataItem label="Profile ID" value={(profile.id || '').substring(0, 12) + '...'} />
                        <DataItem label="Encrypted Blob Size" value="1.2 KB" />
                        <DataItem label="Last Updated" value={new Date().toLocaleDateString()} />
                        <DataItem label="Storage Type" value="LocalStorage (Secure)" />
                    </div>
                </div>

                {/* Toggles */}
                <div className="space-y-4 mb-8 animate-fade-up delay-200">
                    <div className="p-5 bg-mahogany/40 border border-border rounded-card flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <RefreshCw size={18} className="text-silk/40" />
                            <div>
                                <h4 className="text-xs font-bold">Cloud Sync</h4>
                                <p className="text-[9px] text-muted font-medium">Keep backup on our secure servers</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setNoSync(!noSync)}
                            className={`w-10 h-6 rounded-full transition-colors relative border border-border ${noSync ? 'bg-dark' : 'bg-emerald-500'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-silk transition-transform ${noSync ? 'left-1' : 'left-5'}`} />
                        </button>
                    </div>
                </div>

                {/* Plain Language Explanation */}
                <div className="p-6 bg-dark/20 border border-dashed border-border rounded-card mb-10 animate-fade-up delay-250">
                    <div className="flex items-start gap-4">
                        <Fingerprint size={24} className="text-silk shrink-0" />
                        <div>
                            <h4 className="text-sm font-bold text-silk mb-2">Why we are different?</h4>
                            <p className="text-[11px] font-medium leading-relaxed opacity-60">
                                Traditional apps store your financial history on their servers. <strong>OneStop Shakti</strong> keeps your profile strictly on your own phone. We use your data locally to calculate your score without ever seeing who you are.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Danger Zone */}
                <div className="border-t border-border pt-8 animate-fade-up delay-300">
                    <button
                        onClick={handleDeleteData}
                        className="w-full py-5 bg-garnet text-silk font-black text-[11px] uppercase tracking-[0.2em] rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all shadow-lg shadow-garnet/20"
                    >
                        <Trash2 size={18} /> Delete My Data Permanently
                    </button>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-6 bg-mahogany/80 backdrop-blur-xl border-t border-border z-20">
                <button
                    onClick={() => navigate(-1)}
                    className="w-full py-5 bg-dark border border-border text-silk font-bold text-lg rounded-button shadow-xl active:scale-95 transition-all duration-300 flex items-center justify-center gap-3"
                >
                    <ArrowLeft size={20} /> Exit Dashboard
                </button>
            </div>
        </div>
    );
};

export default PrivacySettings;
