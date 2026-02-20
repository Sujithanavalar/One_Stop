
import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

const SplashScreen: React.FC = () => {
    const [stage, setStage] = useState(0);

    useEffect(() => {
        const timers = [
            setTimeout(() => setStage(1), 400),
            setTimeout(() => setStage(2), 1200),
            setTimeout(() => setStage(3), 2000),
        ];
        return () => timers.forEach(clearTimeout);
    }, []);

    return (
        <div className="fixed inset-0 z-[100] bg-mahogany flex flex-col items-center justify-center overflow-hidden">
            {/* Background Glow */}
            <div className={`absolute w-[150%] h-[150%] bg-garnet/10 rounded-full blur-[120px] transition-all duration-1000 ${stage >= 1 ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`} />

            <div className="relative z-10 flex flex-col items-center">
                {/* Logo Animation */}
                <div className={`p-6 bg-dark rounded-full border border-border shadow-garnet transition-all duration-700 ease-out transform ${stage >= 1 ? 'scale-100 rotate-0 opacity-100' : 'scale-0 -rotate-12 opacity-0'
                    }`}>
                    <Sparkles size={80} className="text-garnet animate-pulse" />
                </div>

                {/* Brand Reveal */}
                <div className="mt-8 overflow-hidden h-20">
                    <h1 className={`text-6xl font-black font-display text-silk transition-all duration-1000 ease-out transform ${stage >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                        }`}>
                        OneStop
                    </h1>
                </div>

                {/* Tagline Reveal */}
                <div className="mt-4 px-6 overflow-hidden h-10">
                    <p className={`text-xl text-muted font-medium italic tracking-wide transition-all duration-700 ease-out transform ${stage >= 3 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                        }`}>
                        "Credit Rebuilt For Her"
                    </p>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className={`absolute bottom-10 left-0 right-0 flex justify-center transition-opacity duration-1000 ${stage >= 2 ? 'opacity-30' : 'opacity-0'}`}>
                <div className="flex gap-4 text-[10px] uppercase tracking-[0.3em] font-bold text-muted">
                    <span>Finance</span>
                    <span className="text-garnet">•</span>
                    <span>Dignity</span>
                    <span className="text-garnet">•</span>
                    <span>Growth</span>
                </div>
            </div>
        </div>
    );
};

export default SplashScreen;
