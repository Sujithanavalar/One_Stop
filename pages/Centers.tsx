
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    MapPin,
    Phone,
    Clock,
    ChevronRight,
    Landmark,
    Search,
    ArrowLeft
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';

const ServiceCenterFinder = () => {
    const navigate = useNavigate();
    const { profile } = useAppStore();
    const { t } = useTranslation();

    const district = profile?.district || 'Ramanagara';

    const centers = [
        {
            id: 1,
            name: 'Common Service Center (CSC) - Town Hall',
            type: 'csc',
            address: 'Main Road, Ramanagara, Karnataka',
            distance: '1.2 km',
            hours: '9:00 AM - 6:00 PM',
            phone: '+91 800-456-7890'
        },
        {
            id: 2,
            name: 'State Bank of India - Regional Branch',
            type: 'bank',
            address: 'Near Old Bus Stand, Ramanagara',
            distance: '2.5 km',
            hours: '10:00 AM - 4:00 PM',
            phone: '+91 800-111-2222'
        },
        {
            id: 3,
            name: 'Digital India Seva Kendra',
            type: 'csc',
            address: 'Market Square, Ramanagara',
            distance: '3.8 km',
            hours: '9:30 AM - 7:00 PM',
            phone: '+91 800-987-6543'
        },
        {
            id: 4,
            name: 'e-Gram Panchayath Center',
            type: 'gov',
            address: 'Panchayat Office, Ramanagara Rural',
            distance: '5.1 km',
            hours: '10:00 AM - 5:00 PM',
            phone: '080-2345678'
        }
    ];

    return (
        <div className="flex flex-col min-h-screen bg-mahogany pb-24">
            <TopBar title="Center Finder" />

            <div className="px-6 py-6 overflow-y-auto">
                <div className="mb-8 animate-fade-up">
                    <div className="flex items-center gap-2 mb-2">
                        <MapPin size={16} className="text-garnet" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-silk/60">{district} District</span>
                    </div>
                    <h2 className="text-2xl font-display font-black text-silk brightness-110 tracking-tight">Nearest Centers</h2>
                </div>

                <div className="relative mb-8">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted/50" />
                    <input
                        type="text"
                        placeholder="Search centers..."
                        className="w-full bg-dark/40 border border-border rounded-xl py-4 pl-12 pr-4 text-silk font-bold focus:border-garnet outline-none transition-all placeholder:text-muted/30"
                    />
                </div>

                <div className="space-y-4">
                    {centers.map((center, idx) => (
                        <div
                            key={center.id}
                            className="bg-dark/40 border border-border rounded-card p-5 animate-fade-up group"
                            style={{ animationDelay: `${idx * 100}ms` }}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-mahogany rounded-lg flex items-center justify-center border border-border shrink-0">
                                        {center.type === 'bank' ? <Landmark size={18} className="text-silk" /> : <MapPin size={18} className="text-garnet" />}
                                    </div>
                                    <div>
                                        <h3 className="text-silk font-bold text-sm mb-1 leading-snug">{center.name}</h3>
                                        <p className="text-muted text-[10px] uppercase font-black tracking-widest opacity-60">{center.type}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-garnet font-display font-black text-sm">{center.distance}</div>
                                </div>
                            </div>

                            <div className="space-y-2 mb-6 text-[11px] text-silk/70">
                                <div className="flex items-center gap-2">
                                    <MapPin size={12} className="text-muted/40" />
                                    <span>{center.address}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock size={12} className="text-muted/40" />
                                    <span>{center.hours}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Phone size={12} className="text-muted/40" />
                                    <span>{center.phone}</span>
                                </div>
                            </div>

                            <button className="w-full py-3 bg-garnet text-silk font-black text-[10px] uppercase tracking-widest rounded-lg shadow-garnet flex items-center justify-center gap-2 active:scale-95 transition-all">
                                Get Directions <ChevronRight size={14} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-6 bg-mahogany/80 backdrop-blur-xl border-t border-border z-20">
                <button
                    onClick={() => navigate(-1)}
                    className="w-full py-5 bg-dark border border-border text-silk font-bold text-lg rounded-button shadow-xl active:scale-95 transition-all duration-300 flex items-center justify-center gap-3"
                >
                    <ArrowLeft size={20} /> Go Back
                </button>
            </div>
        </div>
    );
};

export default ServiceCenterFinder;
