import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, PiggyBank, Shield, History, Zap } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';

const ChoiceGrid = ({ label, options, current, onSelect }: any) => (
    <div className="mb-10">
        <label className="block text-muted text-[10px] font-black mb-3 uppercase tracking-[0.2em]">{label}</label>
        <div className="grid grid-cols-2 gap-3">
            {options.map((opt: any) => (
                <button
                    key={opt.id}
                    onClick={() => onSelect(opt.id)}
                    className={`p-4 rounded-card border-2 transition-all duration-300 active:scale-95 text-xs font-bold ${current === opt.id
                        ? 'bg-garnet border-garnet text-silk shadow-garnet'
                        : 'bg-dark/40 border-border text-muted hover:border-garnet/30'
                        }`}
                >
                    {opt.label}
                </button>
            ))}
        </div>
    </div>
);

const InputField = ({ label, icon: Icon, type, value, onChange, unit }: any) => (
    <div className="mb-6 animate-fade-up">
        <label className="block text-muted text-[10px] font-black mb-2 uppercase tracking-[0.2em]">{label}</label>
        <div className="relative group">
            {Icon && (
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-garnet/70 group-focus-within:text-garnet transition-colors">
                    <Icon size={18} />
                </div>
            )}
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={`w-full bg-dark/40 border border-border rounded-card py-4 ${Icon ? 'pl-12' : 'pl-4'} pr-12 text-silk font-bold focus:border-garnet focus:ring-1 focus:ring-garnet outline-none transition-all placeholder:text-muted/30`}
            />
            {unit && (
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-muted/60 font-bold text-xs uppercase tracking-tighter">
                    {unit}
                </div>
            )}
        </div>
    </div>
);

const ProfileForm = () => {
    const navigate = useNavigate();
    const { profile, setProfile } = useAppStore();
    const { t } = useTranslation();

    const [formData, setFormData] = useState(profile || {
        id: 'user-' + Date.now(),
        name: 'Kamala',
        age: 38,
        gender: 'female',
        district: 'Ramanagara',
        state: 'Karnataka',
        locationType: 'rural',
        incomeLevel: 15000,
        workType: 'domestic',
        caste: 'obc',
        businessStatus: 'none',
        annualTurnover: 0,
        weeklySavings: 300,
        shgMonths: 26,
        chitFundCycles: 1,
        billConsistency: 85,
        informalDebt: 5000,
        bankAccount: 'pmjdy',
        monthlyIncome: [6000, 5500, 6500, 5000, 4000, 3000, 3500, 4000, 7000, 8000, 9000, 7500],
        incomeArchetype: 'domestic_variable' as const,
        hasAadhaar: true,
        hasPanCard: false,
        hasRationCard: true,
        hasSHGPassbook: true,
        hasVoterId: true,
        hasEshram: false,
        language: 'kn' as const,
        providedDocs: ['aadhaar', 'ration', 'shg_passbook'],
        createdAt: new Date().toISOString(),
    });

    const labelMap = {
        name: t('fullName'),
        workType: t('workType'),
        weeklySavings: t('weeklySavings'),
        shgMonths: t('shgMembership'),
        chitFundCycles: t('chitFund'),
        informalDebt: t('informalDebt'),
        gender: t('gender'),
        caste: t('caste'),
        locationType: t('locationType'),
        businessStatus: t('businessStatus'),
        incomeLevel: t('incomeLevel')
    };

    const handleSave = () => {
        setProfile(formData as any);
        navigate('/profile-confirm');
    };

    const docList = [
        { id: 'aadhaar', label: t('aadhaar') },
        { id: 'pan', label: t('pan') },
        { id: 'ration', label: t('ration') },
        { id: 'voter', label: t('voter') },
        { id: 'eshram', label: t('eshram') },
        { id: 'shg_passbook', label: t('shg_passbook') }
    ];

    const toggleDoc = (id: string) => {
        const docs = formData.providedDocs || [];
        if (docs.includes(id)) {
            setFormData({ ...formData, providedDocs: docs.filter(d => d !== id) });
        } else {
            setFormData({ ...formData, providedDocs: [...docs, id] });
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-mahogany">
            <TopBar title={t('adjustProfile')} />

            <div className="px-6 py-8">
                <div className="mb-10 animate-fade-up">
                    <h2 className="text-2xl font-display font-black text-silk mb-2 brightness-110 tracking-tight">{t('adjustProfile')}</h2>
                    <p className="text-muted text-sm font-medium tracking-wide italic opacity-80">Refining your financial digital twin for scheme mapping.</p>
                </div>

                <div className="pb-40">
                    <InputField
                        label={labelMap.name}
                        icon={User}
                        type="text"
                        value={formData.name}
                        onChange={(v: string) => setFormData({ ...formData, name: v })}
                    />

                    <ChoiceGrid
                        label={labelMap.gender}
                        current={formData.gender}
                        onSelect={(v: any) => setFormData({ ...formData, gender: v })}
                        options={[{ id: 'female', label: t('female') }, { id: 'male', label: t('male') }, { id: 'other', label: t('other') }]}
                    />

                    <ChoiceGrid
                        label={labelMap.locationType}
                        current={formData.locationType}
                        onSelect={(v: any) => setFormData({ ...formData, locationType: v })}
                        options={[{ id: 'urban', label: t('urban') }, { id: 'rural', label: t('rural') }]}
                    />

                    <ChoiceGrid
                        label={labelMap.caste}
                        current={formData.caste}
                        onSelect={(v: any) => setFormData({ ...formData, caste: v })}
                        options={[
                            { id: 'general', label: t('general') },
                            { id: 'sc', label: t('sc') },
                            { id: 'st', label: t('st') },
                            { id: 'obc', label: t('obc') }
                        ]}
                    />

                    <ChoiceGrid
                        label={labelMap.workType}
                        current={formData.workType}
                        onSelect={(v: any) => setFormData({ ...formData, workType: v })}
                        options={[
                            { id: 'domestic', label: t('domestic') },
                            { id: 'daily_wage', label: t('dailyWage') },
                            { id: 'vendor', label: t('vendor') },
                            { id: 'artisan', label: t('artisan') }
                        ]}
                    />

                    <InputField
                        label={labelMap.incomeLevel}
                        icon={PiggyBank}
                        type="number"
                        unit="/Mo"
                        value={formData.incomeLevel}
                        onChange={(v: any) => setFormData({ ...formData, incomeLevel: parseInt(v) })}
                    />

                    <ChoiceGrid
                        label={labelMap.businessStatus}
                        current={formData.businessStatus}
                        onSelect={(v: any) => setFormData({ ...formData, businessStatus: v })}
                        options={[
                            { id: 'none', label: t('none') },
                            { id: 'new', label: t('new') },
                            { id: 'existing', label: t('existing') }
                        ]}
                    />

                    {formData.businessStatus === 'existing' && (
                        <InputField
                            label={t('annualTurnover')}
                            icon={Zap}
                            type="number"
                            unit="₹"
                            value={formData.annualTurnover}
                            onChange={(v: any) => setFormData({ ...formData, annualTurnover: parseInt(v) })}
                        />
                    )}

                    <div className="h-px bg-border my-8" />

                    <InputField
                        label={labelMap.weeklySavings}
                        icon={Shield}
                        type="number"
                        unit="₹"
                        value={formData.weeklySavings}
                        onChange={(v: any) => setFormData({ ...formData, weeklySavings: parseInt(v) })}
                    />

                    <div className="mb-10">
                        <label className="block text-muted text-[10px] font-black mb-3 uppercase tracking-[0.2em]">{t('providedDocs')}</label>
                        <div className="grid grid-cols-2 gap-3">
                            {docList.map((doc) => (
                                <button
                                    key={doc.id}
                                    onClick={() => toggleDoc(doc.id)}
                                    className={`p-3 rounded-card border-2 text-left transition-all text-[10px] font-bold ${formData.providedDocs.includes(doc.id)
                                        ? 'bg-emerald-500/20 border-emerald-500 text-silk'
                                        : 'bg-dark/40 border-border text-muted opacity-60'
                                        }`}
                                >
                                    {formData.providedDocs.includes(doc.id) ? '✓ ' : '+ '}{doc.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-6 bg-mahogany/80 backdrop-blur-xl border-t border-border z-20">
                <button
                    onClick={handleSave}
                    className="w-full py-5 bg-garnet text-silk font-bold text-lg rounded-button shadow-garnet active:scale-95 transition-all duration-300"
                >
                    {t('updateReview')}
                </button>
            </div>
        </div>
    );
};

export default ProfileForm;
