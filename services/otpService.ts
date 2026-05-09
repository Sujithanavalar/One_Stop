import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { auth } from './firebase';

export interface OtpResponse {
    success: boolean;
    message?: string;
    // No OTP returned for Firebase, it's handled internally
}

// Store confirmationResult in memory or window
let confirmationResult: ConfirmationResult | null = null;

const clearRecaptcha = () => {
    if (window.recaptchaVerifier) {
        try {
            window.recaptchaVerifier.clear();
        } catch (e) {
            console.error('Error clearing Recaptcha:', e);
        }
        window.recaptchaVerifier = null;
    }
};

const setupRecaptcha = (elementId: string) => {
    if (!window.recaptchaVerifier) {
        try {
            window.recaptchaVerifier = new RecaptchaVerifier(auth, elementId, {
                'size': 'invisible',
                'callback': () => {
                    console.log('reCAPTCHA solved');
                }
            });
        } catch (error) {
            console.error('Error setting up reCAPTCHA:', error);
        }
    }
};

const sendFirebaseOtp = async (mobile: string): Promise<OtpResponse> => {
    try {
        console.log('--- OTP Debug Start ---');
        console.log('Mobile:', mobile);

        // Config verification
        const config = auth.app.options;
        console.log('Firebase Config Present:', {
            apiKey: !!config.apiKey,
            authDomain: !!config.authDomain,
            projectId: !!config.projectId
        });

        const phoneNumber = mobile.startsWith('+') ? mobile : `+91${mobile}`;
        console.log('Formatted Phone:', phoneNumber);

        // Setup Recaptcha
        console.log('Setting up reCAPTCHA...');
        setupRecaptcha('recaptcha-container');

        const appVerifier = window.recaptchaVerifier;
        if (!appVerifier) {
            throw new Error('reCAPTCHA verifier not initialized');
        }

        console.log('Attempting signInWithPhoneNumber...');
        confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
        console.log('signInWithPhoneNumber successful!');
        console.log('--- OTP Debug End (Success) ---');

        return { success: true, message: 'OTP sent via Firebase' };
    } catch (error: any) {
        console.error('--- OTP Debug Error ---');
        console.error('Error Code:', error.code);
        console.error('Error Message:', error.message);
        console.error('Stack:', error.stack);

        clearRecaptcha();
        return { success: false, message: `Error: [${error.code || 'unknown'}] ${error.message}` };
    }
};

const verifyOtp = async (mobile: string, userOtp: string): Promise<boolean> => {
    if (!confirmationResult) {
        console.error('No OTP confirmation result found. Did you send the OTP first?');
        return false;
    }

    try {
        await confirmationResult.confirm(userOtp);
        return true;
    } catch (error) {
        console.error('OTP Verification Error:', error);
        return false;
    }
};

// Add type definition for window
declare global {
    interface Window {
        recaptchaVerifier: any;
    }
}

export const otpService = {
    sendOtp: sendFirebaseOtp,
    verifyOtp,
    clearRecaptcha
};
