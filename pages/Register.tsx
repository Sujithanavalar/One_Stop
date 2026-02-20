import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../utils/translations';
import { Sparkles, Phone, ShieldCheck, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';

type Step = 'phone' | 'otp' | 'verifying' | 'done';

const MOCK_OTP = '123456';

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
    const { registerUser } = useAppStore();
    const { t } = useTranslation();

    const [step, setStep] = useState<Step>('phone');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
    const [error, setError] = useState('');
    const [countdown, setCountdown] = useState(0);

    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    const isPhoneValid = /^[6-9]\d{9}$/.test(phone);
    const isNameValid = name.trim().length >= 2;
    const otpValue = otp.join('');

    const handleSendOtp = () => {
        if (!isNameValid || !isPhoneValid) return;
        setError('');
        setStep('otp');
        setCountdown(30);
    };

    const handleVerifyOtp = () => {
        if (otpValue.length !== 6) return;
        setError('');
        setStep('verifying');

        setTimeout(() => {
            if (otpValue === MOCK_OTP) {
                setStep('done');
                registerUser(phone, name.trim());
                setTimeout(() => navigate('/'), 1200);
            } else {
                setStep('otp');
                setError('Invalid OTP. Try 123456');
                setOtp(Array(6).fill(''));
            }
        }, 1500);
    };

    const handleResendOtp = () => {
        if (countdown > 0) return;
        setOtp(Array(6).fill(''));
        setError('');
        setCountdown(30);
    };

    return (
        <div className="flex flex-col min-h-screen bg-mahogany overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-garnet/8 rounded-full blur-[120px] -mr-40 -mt-40" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-garnet/5 rounded-full blur-[100px] -ml-32 -mb-32" />

            {/* Header */}
            <div className="relative pt-16 px-6 pb-8">
                <div className="flex items-center gap-2 mb-6 animate-fade-up">
                    <div className="w-10 h-10 bg-garnet rounded-xl flex items-center justify-center shadow-lg shadow-garnet/30">
                        <Sparkles size={20} className="text-silk" />
                    </div>
                    <div>
                        <span className="text-sm font-black text-silk tracking-tight">OneStop Shakti</span>
                        <p className="text-[8px] font-bold uppercase tracking-[0.3em] text-muted">Credit Rebuilt For Her</p>
                    </div>
                </div>

                <h1 className="text-3xl font-display font-black text-silk leading-tight mb-2 animate-fade-up brightness-110">
                    {step === 'done' ? 'Welcome!' : 'Get Started'}
                </h1>
                <p className="text-muted text-sm font-medium italic opacity-80 animate-fade-up">
                    {step === 'phone' && 'Register with your phone number'}
                    {step === 'otp' && 'Enter the OTP sent to your phone'}
                    {step === 'verifying' && 'Verifying your identity...'}
                    {step === 'done' && 'Your account has been created'}
                </p>
            </div>

            {/* Form Area */}
            <div className="flex-1 px-6 relative z-10">

                {/* Step 1: Name + Phone */}
                {step === 'phone' && (
                    <div className="space-y-6 animate-fade-up">
                        {/* Name Input */}
                        <div>
                            <label className="block text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-3">
                                Your Name
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                placeholder="Enter your full name"
                                className="w-full bg-dark/50 border-2 border-border rounded-xl py-4 px-5 text-silk font-bold text-base focus:border-garnet focus:ring-1 focus:ring-garnet/30 outline-none transition-all placeholder:text-muted/30"
                            />
                        </div>

                        {/* Phone Input */}
                        <div>
                            <label className="block text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-3">
                                Phone Number
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Phone size={18} className="text-garnet/70" />
                                </div>
                                <div className="absolute inset-y-0 left-12 flex items-center pointer-events-none">
                                    <span className="text-silk/50 font-bold text-sm">+91</span>
                                </div>
                                <input
                                    type="tel"
                                    inputMode="numeric"
                                    maxLength={10}
                                    value={phone}
                                    onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                                    placeholder="9876543210"
                                    className="w-full bg-dark/50 border-2 border-border rounded-xl py-4 pl-24 pr-5 text-silk font-bold text-base focus:border-garnet focus:ring-1 focus:ring-garnet/30 outline-none transition-all placeholder:text-muted/30 tracking-widest"
                                />
                            </div>
                            {phone.length > 0 && !isPhoneValid && (
                                <p className="text-garnet text-[10px] font-bold mt-2 uppercase tracking-wider">
                                    Enter valid 10-digit mobile number
                                </p>
                            )}
                        </div>

                        {/* Info card */}
                        <div className="bg-dark/30 border border-border/50 rounded-xl p-4 flex items-start gap-3">
                            <ShieldCheck size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                            <p className="text-[10px] text-muted font-medium leading-relaxed">
                                We'll send a one-time verification code. Your data stays private on your device.
                                <br /><span className="text-garnet font-bold">Demo OTP: 123456</span>
                            </p>
                        </div>

                        {/* Send OTP Button */}
                        <button
                            onClick={handleSendOtp}
                            disabled={!isPhoneValid || !isNameValid}
                            className={`w-full py-5 rounded-xl font-black text-base uppercase tracking-widest flex items-center justify-center gap-3 transition-all duration-300 active:scale-95
                ${isPhoneValid && isNameValid
                                    ? 'bg-garnet text-silk shadow-lg shadow-garnet/30'
                                    : 'bg-dark/40 text-muted/40 border border-border cursor-not-allowed'
                                }`}
                        >
                            Send OTP <ArrowRight size={20} />
                        </button>
                    </div>
                )}

                {/* Step 2: OTP Entry */}
                {step === 'otp' && (
                    <div className="space-y-8 animate-fade-up">
                        <div className="text-center">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-dark/40 rounded-full border border-border mb-6">
                                <Phone size={14} className="text-garnet" />
                                <span className="text-silk font-bold text-sm">+91 {phone}</span>
                                <button onClick={() => setStep('phone')} className="text-garnet text-[9px] font-black uppercase tracking-wider ml-2 hover:text-silk transition-colors">
                                    Edit
                                </button>
                            </div>
                        </div>

                        <OtpInputGroup otp={otp} onChange={setOtp} />

                        {error && (
                            <div className="text-center">
                                <p className="text-garnet text-xs font-bold animate-fade-up">{error}</p>
                            </div>
                        )}

                        <button
                            onClick={handleVerifyOtp}
                            disabled={otpValue.length !== 6}
                            className={`w-full py-5 rounded-xl font-black text-base uppercase tracking-widest flex items-center justify-center gap-3 transition-all duration-300 active:scale-95
                ${otpValue.length === 6
                                    ? 'bg-garnet text-silk shadow-lg shadow-garnet/30'
                                    : 'bg-dark/40 text-muted/40 border border-border cursor-not-allowed'
                                }`}
                        >
                            Verify & Register <CheckCircle2 size={20} />
                        </button>

                        <div className="text-center">
                            <button
                                onClick={handleResendOtp}
                                disabled={countdown > 0}
                                className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors
                  ${countdown > 0 ? 'text-muted/40 cursor-not-allowed' : 'text-garnet hover:text-silk'}`}
                            >
                                {countdown > 0 ? `Resend OTP in ${countdown}s` : 'Resend OTP'}
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 3: Verifying */}
                {step === 'verifying' && (
                    <div className="flex flex-col items-center justify-center py-20 animate-fade-up">
                        <div className="w-20 h-20 bg-dark/40 rounded-full flex items-center justify-center border border-border mb-6">
                            <Loader2 size={36} className="text-garnet animate-spin" />
                        </div>
                        <h3 className="text-xl font-display font-black text-silk mb-2">Verifying OTP</h3>
                        <p className="text-muted text-xs font-medium">Please wait...</p>
                    </div>
                )}

                {/* Step 4: Success */}
                {step === 'done' && (
                    <div className="flex flex-col items-center justify-center py-20 animate-fade-up">
                        <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/30 mb-6">
                            <CheckCircle2 size={40} className="text-emerald-500" />
                        </div>
                        <h3 className="text-xl font-display font-black text-silk mb-2">Welcome, {name}!</h3>
                        <p className="text-muted text-xs font-medium">Taking you to OneStop Shakti...</p>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="px-6 py-8 text-center">
                <div className="inline-flex items-center text-[8px] font-black uppercase tracking-[0.2em] text-muted/50">
                    <ShieldCheck size={10} className="mr-1" />
                    Your data never leaves your device
                </div>
            </div>
        </div>
    );
};

export default Register;
