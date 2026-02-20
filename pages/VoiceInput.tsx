import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import TopBar from '../components/layout/TopBar';
import { Mic, AlertCircle } from 'lucide-react';

const VoiceInput = () => {
  const navigate = useNavigate();
  const { setProfile } = useAppStore();
  const { t } = useTranslation();
  const [isListening, setIsListening] = useState(false);
  const [status, setStatus] = useState<'idle' | 'listening' | 'processing' | 'done'>('idle');

  const startListening = () => {
    setIsListening(true);
    setStatus('listening');

    setTimeout(() => {
      setStatus('processing');
      setTimeout(() => {
        setStatus('done');
        setIsListening(false);
        setProfile({
          name: "Kamala",
          age: 38,
          workType: "domestic",
          weeklySavings: 300,
          shgMonths: 26,
          chitFundCycles: 1,
          informalDebt: 5000,
        } as any);
        navigate('/profile-confirm');
      }, 2000);
    }, 3000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-mahogany">
      <TopBar title={t('voiceEntry')} />

      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="text-center mb-16 animate-fade-up">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border mb-6 ${status === 'listening' ? 'bg-velvet/10 border-velvet/20 text-velvet' : 'bg-garnet/10 border-garnet/20 text-garnet'
            }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${status === 'listening' ? 'bg-velvet animate-pulse' : 'bg-garnet'}`} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">
              {status === 'listening' ? t('listening') : status === 'processing' ? t('understanding') : t('voiceEntry')}
            </span>
          </div>
          <h2 className="text-3xl font-display font-black text-silk leading-tight brightness-110">
            {status === 'idle' ? t('tellWork') : status === 'listening' ? t('listening') : t('understanding')}
          </h2>
        </div>

        <div className="relative mb-20 group">
          <div className={`absolute inset-0 bg-garnet/20 rounded-full blur-3xl transition-opacity duration-1000 ${isListening ? 'opacity-100' : 'opacity-0'}`} />

          <button
            onClick={startListening}
            className={`relative z-10 w-48 h-48 rounded-full flex items-center justify-center transition-all duration-500 transform active:scale-95 ${isListening ? 'bg-mahogany scale-110' : 'bg-dark border-4 border-border'
              }`}
          >
            {isListening ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute inset-0 bg-garnet/10 rounded-full animate-ping" />
                <div className="absolute inset-4 bg-garnet/20 rounded-full animate-pulse" />
                <Mic size={56} className="text-garnet animate-bounce-subtle" />
              </div>
            ) : (
              <Mic size={56} className="text-muted group-hover:text-silk transition-colors" />
            )}
          </button>
        </div>

        <div className="w-full max-w-xs space-y-6">
          <div className="p-6 bg-dark/40 backdrop-blur-md rounded-panel border border-border animate-fade-up">
            <p className="text-muted text-xs leading-relaxed italic opacity-80">
              {t('voiceExample')}
            </p>
          </div>

          <button
            onClick={() => navigate('/profile-form')}
            className="w-full text-silk/60 hover:text-silk text-[10px] font-black uppercase tracking-[0.3em] py-4 transition-all"
          >
            {t('fillForm')}
          </button>
        </div>
      </div>

      <div className="p-6 text-center">
        <div className="inline-flex items-center text-[8px] font-black uppercase tracking-[0.2em] text-muted">
          <AlertCircle size={10} className="mr-1" />
          {t('private')}
        </div>
      </div>
    </div>
  );
};

export default VoiceInput;
