import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import { Sparkles, Phone, ShieldCheck, ArrowRight, CheckCircle2, Loader2, User } from 'lucide-react';
import { otpService } from '../services/otpService';
type Step = 'info' | 'otp' | 'done';
const OtpInputGroup = ({ otp, onChange }: { otp: string[]; onChange: (otp: string[]) => void }) => {
    const inputs = useRef<(HTMLInputElement | null)[]>([]);
    const handleChange = (index: number, value: string) => {
        if (!/^\d?$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        onChange(newOtp);
        if (value && index < 5) {
            inputs.current[index + 1]?.focus();
        }
    };
    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputs.current[index - 1]?.focus();
        }
    };
    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
        const newOtp = [...otp];
        for (let i = 0; i < 6; i++) {
            newOtp[i] = pasted[i] || '';
        }
        onChange(newOtp);
        const focusIdx = Math.min(pasted.length, 5);
        inputs.current[focusIdx]?.focus();
    };
    return (
        <div className="flex gap-3 justify-center" onPaste={handlePaste}>
            {otp.map((digit, i) => (
                <input
                    key={i}
                    ref={el => { inputs.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={e => handleChange(i, e.target.value)}
                    onKeyDown={e => handleKeyDown(i, e)}
                    className={`w-12 h-14 text-center text-xl font-black bg-dark/60 border-2 rounded-xl outline-none transition-all duration-300 text-silk
            ${digit ? 'border-garnet shadow-lg shadow-garnet/20' : 'border-border focus:border-garnet/60'}`}
                    autoFocus={i === 0}
                />
            ))}
        </div>
    );
};
const Register = () => {
    const navigate = useNavigate();
    const { registerUser, error: storeError, isLoading: storeLoading } = useAppStore();
    const { t } = useTranslation();

    const [step, setStep] = useState<Step>('info');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [countdown, setCountdown] = useState(0);
    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);
    useEffect(() => {
        return () => {
            otpService.clearRecaptcha();
        };
    }, []);
    const isPhoneValid = /^\d{10}$/.test(phone);
    const isNameValid = name.trim().length >= 2;
    const otpValue = otp.join('');
    const handleSendOtp = async () => {
        setError('');
        setIsLoading(true);
        try {
            const response = await otpService.sendOtp(phone);
            if (response.success) {
                setStep('otp');
                setCountdown(30);
            } else {
                setError(response.message || 'Failed to send OTP');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        if (otpValue.length !== 6) {
            console.warn('OTP verification attempted with incomplete code:', otpValue.length);
            return;
        }
        setError('');
        setIsLoading(true);
        try {
            console.log('Verifying OTP for:', phone);
            const isValid = await otpService.verifyOtp(phone, otpValue);
            console.log('OTP Verification result:', isValid);
            if (isValid) {
                console.log('Registering user:', name);
                await registerUser(name, phone);
                console.log('Registration successful, moving to done step');
                setStep('done');
                console.log('Setting navigation timeout...');
                setTimeout(() => {
                    console.log('Navigating to /landing');
                    navigate('/language');

                }, 1200);
            } else {
                setError('Invalid OTP. Please try again.');
                setOtp(Array(6).fill(''));
            }
        } catch (err) {
            console.error('Final Verification Error:', err);
            setError('Verification failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };
    const handleResendOtp = () => {
        if (countdown > 0) return;
        setOtp(Array(6).fill(''));
        setError('');
        handleSendOtp();
    };
    return (
        <div className="flex flex-col min-h-screen bg-mahogany overflow-hidden relative">
            <div className="absolute top-0 right-0 w-80 h-80 bg-garnet/8 rounded-full blur-[120px] -mr-40 -mt-40" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-garnet/5 rounded-full blur-[100px] -ml-32 -mb-32" />
            <div className="relative pt-16 px-6 pb-8">
                <div className="flex items-center gap-2 mb-6 animate-fade-up">
                    <div className="w-10 h-10 bg-garnet rounded-xl flex items-center justify-center shadow-lg shadow-garnet/30">
                        <Sparkles size={20} className="text-silk" />
                    </div>
                    <div>
                        <span className="text-sm font-black text-silk tracking-tight">OneStop Shakti</span>
                        <p className="text-[8px] font-bold uppercase tracking-[0.3em] text-muted">Empowering Women's Credit</p>
                    </div>
                </div>
                <div className="h-20">
                    <h1 className="text-3xl font-display font-black text-silk leading-tight mb-2 animate-fade-in brightness-110">
                        {step === 'done' ? 'Welcome!' : 'Get Started'}
                    </h1>
                    <p className="text-muted text-sm font-medium italic opacity-80 animate-fade-in">
                        {step === 'info' && 'Enter your details to begin'}
                        {step === 'otp' && 'Type the 6-digit code sent to your phone'}
                        {step === 'done' && 'Your secure account is ready!'}
                    </p>
                </div>
            </div>

            {/* Form Area */}
            <div className="flex-1 px-6 relative z-10">
                {(error || storeError) && (
                    <div className="mb-6 p-4 bg-garnet/10 border border-garnet/20 rounded-2xl animate-shake">
                        <p className="text-garnet text-xs font-bold flex items-center gap-2 uppercase tracking-wider justify-center text-center">
                            <ShieldCheck size={14} /> {error || storeError}
                        </p>
                    </div>
                )}

                {step === 'info' && (
                    <div className="space-y-7 animate-fade-up">
                        <div className="space-y-6">
                            {/* Name Input */}
                            <div className="group transition-all duration-300">
                                <label className="block text-[10px] font-black text-muted/60 uppercase tracking-[0.2em] mb-2.5 ml-1 transition-colors group-focus-within:text-garnet">
                                    Full Name
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-garnet/50">
                                        <User size={20} />
                                    </div>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={e => setName(e.target.value)}
                                        placeholder="e.g. Kamala Devi"
                                        className="w-full bg-dark/40 border-2 border-border/40 rounded-2xl py-5 pl-16 pr-6 text-silk font-bold text-lg focus:border-garnet/60 focus:bg-dark/60 focus:ring-4 focus:ring-garnet/10 outline-none transition-all placeholder:text-muted/20"
                                    />
                                </div>
                            </div>

                            {/* Phone Input */}
                            <div className="group transition-all duration-300">
                                <label className="block text-[10px] font-black text-muted/60 uppercase tracking-[0.2em] mb-2.5 ml-1 transition-colors group-focus-within:text-garnet">
                                    Mobile Number
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                                        <Phone size={20} className="text-garnet/50" />
                                    </div>
                                    <div className="absolute inset-y-0 left-16 flex items-center pointer-events-none">
                                        <span className="text-silk/30 font-black text-sm pr-3 border-r border-border/30">+91</span>
                                    </div>
                                    <input
                                        type="tel"
                                        inputMode="numeric"
                                        maxLength={10}
                                        value={phone}
                                        onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                                        placeholder="90000 00000"
                                        className="w-full bg-dark/40 border-2 border-border/40 rounded-2xl py-5 pl-28 pr-6 text-silk font-bold text-lg focus:border-garnet/60 focus:bg-dark/60 focus:ring-4 focus:ring-garnet/10 outline-none transition-all placeholder:text-muted/20 tracking-[0.1em]"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="bg-dark/20 backdrop-blur-sm border border-border/30 rounded-2xl p-5 flex items-start gap-4 transition-all hover:bg-dark/30">
                            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                                <ShieldCheck size={20} className="text-emerald-500" />
                            </div>
                            <p className="text-[11px] text-muted font-bold leading-relaxed pt-0.5">
                                Your information is encrypted and secure. We use bank-grade security for your data protection.
                            </p>
                        </div>

                        <button
                            onClick={handleSendOtp}
                            disabled={!isPhoneValid || !isNameValid || isLoading}
                            className={`w-full py-5 rounded-2xl font-black text-base uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all duration-500 active:scale-95 group
                ${(isPhoneValid && isNameValid && !isLoading)
                                    ? 'bg-garnet text-silk shadow-2xl shadow-garnet/30 hover:brightness-110'
                                    : 'bg-dark/20 text-muted/30 border border-border/30 cursor-not-allowed opacity-50'
                                }`}
                        >
                            {isLoading ? (
                                <Loader2 size={24} className="animate-spin" />
                            ) : (
                                <>Secure OTP <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>
                            )}
                        </button>
                    </div>
                )}

                {step === 'otp' && (
                    <div className="space-y-10 animate-fade-up">
                        <div className="text-center">
                            <div className="inline-flex items-center gap-3 px-6 py-3 bg-dark/40 backdrop-blur-md rounded-full border border-border/30 mb-2">
                                <Phone size={14} className="text-garnet" />
                                <span className="text-silk font-bold text-sm tracking-widest">+91 {phone}</span>
                                <button onClick={() => setStep('info')} className="text-garnet text-[9px] font-black uppercase tracking-widest ml-2 hover:text-silk transition-colors">
                                    Change
                                </button>
                            </div>
                            <p className="text-muted text-[10px] font-bold uppercase tracking-widest mt-2 animate-pulse">Waiting for code...</p>
                        </div>

                        <OtpInputGroup otp={otp} onChange={setOtp} />

                        <div className="space-y-4">
                            <button
                                onClick={handleVerifyOtp}
                                disabled={otpValue.length !== 6 || isLoading || storeLoading}
                                className={`w-full py-5 rounded-2xl font-black text-base uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all duration-500 active:scale-95
                    ${otpValue.length === 6 && !isLoading && !storeLoading
                                        ? 'bg-garnet text-silk shadow-2xl shadow-garnet/30'
                                        : 'bg-dark/20 text-muted/30 border border-border/30 cursor-not-allowed opacity-50'
                                    }`}
                            >
                                {isLoading || storeLoading ? <Loader2 size={24} className="animate-spin" /> : <>Verify & Access <CheckCircle2 size={20} /></>}
                            </button>

                            <button
                                onClick={handleResendOtp}
                                disabled={countdown > 0}
                                className={`w-full py-4 text-[10px] font-black uppercase tracking-[0.3em] transition-all rounded-xl
                    ${countdown > 0 ? 'text-muted/20 cursor-not-allowed' : 'text-garnet hover:text-silk hover:bg-garnet/5'}`}
                            >
                                {countdown > 0 ? `Retry in ${countdown}s` : 'Resend Security Code'}
                            </button>
                        </div>
                    </div>
                )}

                {step === 'done' && (
                    <div className="flex flex-col items-center justify-center py-20 animate-fade-up">
                        <div className="relative mb-8">
                            <div className="absolute inset-0 bg-emerald-500/20 blur-2xl rounded-full scale-150 animate-pulse" />
                            <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center border-2 border-emerald-500/30 relative">
                                <CheckCircle2 size={48} className="text-emerald-500" />
                            </div>
                        </div>
                        <h3 className="text-2xl font-display font-black text-silk mb-3 tracking-tight">Identity Verified</h3>
                        <p className="text-muted text-xs font-bold uppercase tracking-widest opacity-60">Preparing your dashboard...</p>
                    </div>
                )}
            </div>

            {/* Footer / Info */}
            <div className="px-6 py-12 text-center relative z-10">
                <div className="inline-flex items-center text-[9px] font-black uppercase tracking-[0.3em] text-muted/40 bg-dark/20 px-4 py-2 rounded-full border border-border/10">
                    <ShieldCheck size={12} className="mr-2 text-emerald-500/50" />
                    Secure Bank-Grade Authentication
                </div>
                {/* Firebase recaptcha container */}
                <div id="recaptcha-container" className="mt-4 flex justify-center opacity-50 scale-75"></div>
            </div>
        </div>
    );
};

export default Register;