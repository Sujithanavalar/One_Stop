
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Users,
    UserPlus,
    Search,
    ArrowRight,
    Download,
    Filter,
    TrendingUp,
    ShieldCheck,
    AlertCircle,
    LayoutGrid,
    List as ListIcon,
    ChevronRight
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';

const GroupMetric = ({ label, value, icon: Icon, color }: any) => (
    <div className="bg-dark/40 border border-border p-4 rounded-card">
        <div className="flex justify-between items-start mb-2">
            <Icon size={16} className={color} />
            <span className={`text-xl font-display font-black text-silk`}>{value}</span>
        </div>
        <div className="text-[8px] font-black uppercase tracking-widest text-muted">{label}</div>
    </div>
);

const SHGDashboard = () => {
    const navigate = useNavigate();
    const { members, selectMember, computeScore } = useAppStore();
    const { t } = useTranslation();
    const [view, setView] = useState<'grid' | 'list'>('list');
    const [search, setSearch] = useState('');

    const filteredMembers = members.filter(m =>
        m.name.toLowerCase().includes(search.toLowerCase())
    );

    // Group metrics
    const avgScore = members.length > 0
        ? Math.round(members.reduce((acc, current) => acc + 50, 0) / members.length) // Mock score 50 for now
        : 0;

    const handleSelectMember = (id: string) => {
        selectMember(id);
        navigate('/score-dashboard');
    };

    return (
        <div className="flex flex-col min-h-screen bg-mahogany pb-24 text-silk">
            <TopBar title="Operator Mode" showBack={true} />

            <div className="px-6 py-6">
                <div className="mb-8 animate-fade-up">
                    <div className="flex justify-between items-end mb-2">
                        <div>
                            <h2 className="text-2xl font-display font-black brightness-110 tracking-tight">SHG Group Dashboard</h2>
                            <p className="text-muted text-sm font-medium italic opacity-80 leading-relaxed">
                                Managing "Nari Shakti" Collective
                            </p>
                        </div>
                        <button
                            onClick={() => navigate('/profile-form')}
                            className="w-10 h-10 bg-garnet rounded-full flex items-center justify-center shadow-garnet active:scale-95 transition-all"
                        >
                            <UserPlus size={20} />
                        </button>
                    </div>
                </div>

                {/* Group Intelligence */}
                <div className="grid grid-cols-2 gap-4 mb-8 animate-fade-up delay-100">
                    <GroupMetric
                        label="Collective Score"
                        value={avgScore}
                        icon={TrendingUp}
                        color="text-emerald-500"
                    />
                    <GroupMetric
                        label="Loan Eligibility"
                        value="₹3.5L"
                        icon={ShieldCheck}
                        color="text-silk"
                    />
                </div>

                {/* Search & Tabs */}
                <div className="flex gap-3 mb-6 animate-fade-up delay-150">
                    <div className="relative flex-1">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted/50" />
                        <input
                            type="text"
                            placeholder="Search members..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-dark/40 border border-border rounded-lg py-2 pl-10 pr-4 text-xs font-bold focus:border-garnet outline-none transition-all placeholder:text-muted/30"
                        />
                    </div>
                    <button
                        onClick={() => setView(view === 'grid' ? 'list' : 'grid')}
                        className="p-2 bg-dark/40 border border-border rounded-lg text-muted hover:text-silk transition-colors"
                    >
                        {view === 'grid' ? <ListIcon size={20} /> : <LayoutGrid size={20} />}
                    </button>
                </div>

                {/* Member List */}
                <div className="space-y-4 mb-10 overflow-hidden">
                    {filteredMembers.length === 0 ? (
                        <div className="py-20 text-center animate-fade-up">
                            <Users size={48} className="mx-auto text-muted/20 mb-4" />
                            <p className="text-muted text-sm font-bold">No members added yet.</p>
                            <button
                                onClick={() => navigate('/profile-form')}
                                className="mt-4 px-6 py-2 border border-garnet/30 text-garnet font-black text-[10px] uppercase tracking-widest rounded-full"
                            >
                                Add First Member
                            </button>
                        </div>
                    ) : (
                        filteredMembers.map((member, idx) => (
                            <div
                                key={member.id}
                                onClick={() => handleSelectMember(member.id)}
                                className="bg-dark/40 border border-border p-4 rounded-card flex items-center justify-between group cursor-pointer hover:border-garnet/30 transition-all animate-fade-up"
                                style={{ animationDelay: `${idx * 100}ms` }}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-garnet/20 border border-garnet/30 flex items-center justify-center text-garnet font-black">
                                        {member.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold mb-0.5">{member.name}</h4>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[8px] font-black uppercase text-muted tracking-widest">{member.workType}</span>
                                            <span className="w-1 h-1 rounded-full bg-border" />
                                            <span className="text-[8px] font-black uppercase text-emerald-500 tracking-widest">Ready</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="text-right">
                                        <div className="text-lg font-display font-black">64</div>
                                        <div className="text-[7px] font-black uppercase tracking-tighter text-muted">SHAKTI</div>
                                    </div>
                                    <ChevronRight size={18} className="text-muted group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Action Bar */}
                <div className="flex gap-4 mb-20">
                    <button className="flex-1 py-4 bg-dark border border-border rounded-xl text-silk font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2">
                        <Download size={16} /> Export Actions
                    </button>
                    <button className="flex-1 py-4 bg-dark border border-border rounded-xl text-silk font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 text-garnet">
                        <Filter size={16} /> Prioritize
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SHGDashboard;
