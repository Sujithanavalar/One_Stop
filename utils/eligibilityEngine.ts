
import { UserProfile, Scheme, ShaktiScore, SchemeRequirement } from '../types';

export const WEIGHTS = {
    eligibilityScore: 0.6,
    documentReadiness: 0.4
};

export const DOCUMENT_MAP: Record<string, { label: string, authority: string, time: string, fees: string }> = {
    aadhaar: { label: 'Aadhaar Card', authority: 'UIDAI', time: '15-30 Days', fees: 'Free' },
    pan: { label: 'PAN Card', authority: 'Income Tax Dept', time: '10-20 Days', fees: '₹107' },
    ration: { label: 'Ration Card', authority: 'Food & Civil Supplies', time: '30 Days', fees: 'Free' },
    voter: { label: 'Voter ID', authority: 'Election Commission', time: '30-45 Days', fees: 'Free' },
    shg_passbook: { label: 'SHG Passbook', authority: 'Self Help Group', time: 'Instant', fees: 'Free' },
    eshram: { label: 'e-Shram Card', authority: 'CSC / Labour Dept', time: 'Instant', fees: 'Free' },
    income_cert: { label: 'Income Certificate', authority: 'Tehsildar Office', time: '15 Days', fees: '₹30-50' },
    caste_cert: { label: 'Caste Certificate', authority: 'Tehsildar Office', time: '15-20 Days', fees: '₹30-50' },
    business_plan: { label: 'Project Report / Plan', authority: 'MSME Center / Bank', time: '7 Days', fees: 'Varies' }
};

export const SCHEMES: Omit<Scheme, 'status' | 'requirements' | 'probability'>[] = [
    {
        id: 'pmjdy',
        name: 'PMJDY',
        fullName: 'Pradhan Mantri Jan Dhan Yojana',
        ministry: 'Ministry of Finance',
        description: 'National Mission for Financial Inclusion to ensure access to financial services namely, banking/ savings & deposit accounts, remittance, credit, insurance, pension in an affordable manner.',
        maxAmount: 10000,
        interestRate: 0,
        tenureMonths: 12,
        minScore: 0,
        requiredDocs: ['aadhaar'],
        benefits: ['₹10,000 Overdraft', 'Accident Insurance', 'Zero Balance Account'],
        applyUrl: 'https://pmjdy.gov.in/',
        helplineNumber: '1800-11-0001',
        icon: 'Landmark',
        colorClass: 'forest'
    },
    {
        id: 'eshram',
        name: 'e-Shram',
        fullName: 'e-Shram Card',
        ministry: 'Ministry of Labour & Employment',
        description: 'A centralized database of unorganized workers seeded with Aadhaar. It will help in delivering social security benefits and sharing information among various stakeholders.',
        maxAmount: 200000,
        interestRate: 0,
        tenureMonths: 0,
        minScore: 0,
        requiredDocs: ['aadhaar', 'ration'],
        benefits: ['₹2 Lakh Accident Cover', 'Social Security Benefits'],
        applyUrl: 'https://eshram.gov.in/',
        helplineNumber: '14434',
        icon: 'HardHat',
        colorClass: 'forest'
    },
    {
        id: 'pmjay',
        name: 'PM-JAY',
        fullName: 'Ayushman Bharat (PM-JAY)',
        ministry: 'Ministry of Health & Family Welfare',
        description: 'The world\'s largest health insurance scheme fully financed by the government. It provides health cover of ₹5 lakhs per family per year for secondary and tertiary care hospitalization.',
        maxAmount: 500000,
        interestRate: 0,
        tenureMonths: 0,
        minScore: 0,
        requiredDocs: ['aadhaar', 'ration', 'income_cert'],
        benefits: ['₹5 Lakh Health Cover', 'Cashless Hospitalization'],
        applyUrl: 'https://pmjay.gov.in/',
        helplineNumber: '14555',
        icon: 'HeartPulse',
        colorClass: 'forest'
    },
    {
        id: 'mudra-shishu',
        name: 'Mudra Shishu',
        fullName: 'PMMY Shishu Loan',
        ministry: 'Ministry of Finance',
        description: 'Loans up to ₹50,000 for entrepreneurs starting their small business journey or needing small working capital.',
        maxAmount: 50000,
        interestRate: 8.5,
        tenureMonths: 60,
        minScore: 40,
        requiredDocs: ['aadhaar', 'pan', 'business_plan'],
        benefits: ['Low Interest', 'No Collateral', 'Small Business Support'],
        applyUrl: 'https://www.mudra.org.in/',
        helplineNumber: '1800-180-1111',
        icon: 'Store',
        colorClass: 'forest'
    },
    {
        id: 'mudra-kishor',
        name: 'Mudra Kishor',
        fullName: 'PMMY Kishor Loan',
        ministry: 'Ministry of Finance',
        description: 'Loans above ₹50,000 and up to ₹5,00,000 for entrepreneurs whose business is already running and needs funds for expansion.',
        maxAmount: 500000,
        interestRate: 10,
        tenureMonths: 60,
        minScore: 55,
        requiredDocs: ['aadhaar', 'pan', 'business_plan', 'income_cert'],
        benefits: ['Business Expansion', 'No Collateral', 'Medium Loan Support'],
        applyUrl: 'https://www.mudra.org.in/',
        helplineNumber: '1800-180-1111',
        icon: 'TrendingUp',
        colorClass: 'gold'
    },
    {
        id: 'mudra-tarun',
        name: 'Mudra Tarun',
        fullName: 'PMMY Tarun Loan',
        ministry: 'Ministry of Finance',
        description: 'Loans above ₹5,00,000 and up to ₹10,00,000 for established businesses for significant scaling and machinery purchase.',
        maxAmount: 1000000,
        interestRate: 12,
        tenureMonths: 84,
        minScore: 70,
        requiredDocs: ['aadhaar', 'pan', 'business_plan', 'income_cert'],
        benefits: ['Scaling Business', 'Higher Loan Amount', 'Long-term Support'],
        applyUrl: 'https://www.mudra.org.in/',
        helplineNumber: '1800-180-1111',
        icon: 'Zap',
        colorClass: 'velvet'
    },
    {
        id: 'shg-link',
        name: 'SHG-Bank Linkage',
        fullName: 'SHG-Bank Linkage Programme',
        ministry: 'NABARD',
        description: 'A credit delivery mechanism for Self Help Groups to access bank credit at subsidised interest rates based on group savings and discipline.',
        maxAmount: 300000,
        interestRate: 7,
        tenureMonths: 36,
        minScore: 30,
        requiredDocs: ['aadhaar', 'shg_passbook'],
        benefits: ['Lowest Interest', 'Group Guarantee', 'Flexible Repayment'],
        applyUrl: '#',
        helplineNumber: '022-26539242',
        icon: 'Users',
        colorClass: 'forest'
    },
    {
        id: 'standup-india',
        name: 'Stand-Up India',
        fullName: 'Stand-Up India Scheme',
        ministry: 'Ministry of Finance',
        description: 'Specifically targets SC/ST and Women entrepreneurs for setting up Greenfield enterprises (manufacturing, services, or trading sector).',
        maxAmount: 10000000,
        interestRate: 9,
        tenureMonths: 84,
        minScore: 65,
        requiredDocs: ['aadhaar', 'pan', 'caste_cert', 'business_plan', 'income_cert'],
        benefits: ['Loan up to ₹1 Crore', 'Women/SC/ST Focused', 'Greenfield Enterprise Support'],
        applyUrl: 'https://www.standupmitra.in/',
        helplineNumber: '1800-11-0001',
        icon: 'Award',
        colorClass: 'velvet'
    }
];

export const getSchemes = (profile: UserProfile, score: number): Scheme[] => {
    return SCHEMES.map(base => {
        const requirements: SchemeRequirement[] = base.requiredDocs.map(docId => {
            const doc = DOCUMENT_MAP[docId];
            return {
                id: docId,
                label: doc.label,
                met: profile.providedDocs.includes(docId),
                docNeeded: doc.label,
                howToGet: `Visit nearest ${doc.authority} office with proof of identity.`,
                authority: doc.authority,
                estimatedTime: doc.time,
                fees: doc.fees === 'Free' ? 0 : parseInt(doc.fees.replace(/\D/g, '')) || 50
            };
        });

        // Score based requirement
        requirements.push({
            id: 'shakti_score',
            label: `Min Shakti Score: ${base.minScore}`,
            met: score >= base.minScore
        });

        // Stand-up India specific criteria
        if (base.id === 'standup-india') {
            requirements.push({
                id: 'gender_caste',
                label: 'Women or SC/ST Category',
                met: profile.gender === 'female' || profile.caste === 'sc' || profile.caste === 'st'
            });
        }

        const metCount = requirements.filter(r => r.met).length;
        const totalCount = requirements.length;

        // Calculate Probability
        const scoreProb = Math.min(100, (score / (base.minScore || 1)) * 50);
        const docProb = (metCount / totalCount) * 50;
        const probability = Math.round(scoreProb + docProb);

        let status: 'eligible' | 'partial' | 'ineligible' = 'ineligible';
        if (metCount === totalCount && score >= base.minScore) {
            status = 'eligible';
        } else if (metCount >= totalCount - 2 || score >= base.minScore - 10) {
            status = 'partial';
        }

        return {
            ...base,
            status,
            requirements,
            probability: Math.min(100, Math.max(0, probability))
        } as Scheme;
    });
};
