
import { create } from 'zustand';
import { AppState, UserProfile, Language, ShaktiScore, AuthUser } from '../types';
import { calculateShaktiScore } from '../utils/scoreEngine';
import { getSchemes } from '../utils/eligibilityEngine';

// AES encryption mock for demo
const encrypt = (data: any) => JSON.stringify(data);
const decrypt = (data: string) => JSON.parse(data);

// Load saved auth from localStorage
const loadAuth = (): AuthUser | null => {
  try {
    const saved = localStorage.getItem('onestop_auth');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const savedAuth = loadAuth();

const KAMALA_PROFILE: UserProfile = {
  id: 'kamala-id-123',
  name: "Kamala",
  age: 38,
  gender: "female",
  district: "Ramanagara",
  state: "Karnataka",
  locationType: "rural",
  incomeLevel: 15000,
  workType: "domestic",
  caste: "obc",
  businessStatus: "none",
  annualTurnover: 0,
  weeklySavings: 300,
  shgMonths: 26,
  chitFundCycles: 1,
  billConsistency: 85,
  informalDebt: 5000,
  bankAccount: "pmjdy",
  monthlyIncome: [6000, 5500, 6500, 5000, 4000, 3000, 3500, 4000, 7000, 8000, 9000, 7500],
  incomeArchetype: 'domestic_variable',
  hasAadhaar: true,
  hasPanCard: false,
  hasRationCard: true,
  hasSHGPassbook: true,
  hasVoterId: true,
  hasEshram: false,
  language: "kn",
  providedDocs: ['aadhaar', 'ration_card', 'shg_passbook'],
  createdAt: new Date().toISOString()
};

export const useAppStore = create<AppState>((set, get) => ({
  // Auth state
  isAuthenticated: !!savedAuth,
  authUser: savedAuth,

  registerUser: (phone: string, name: string) => {
    const authUser: AuthUser = { phone, name, registeredAt: new Date().toISOString() };
    localStorage.setItem('onestop_auth', JSON.stringify(authUser));
    set({ isAuthenticated: true, authUser });
  },

  logout: () => {
    localStorage.removeItem('onestop_auth');
    localStorage.removeItem('onestop_profile');
    set({
      isAuthenticated: false,
      authUser: null,
      profile: null,
      score: null,
      schemes: [],
      demoMode: false,
    });
  },

  language: 'kn',
  profile: null,
  score: null,
  schemes: [],
  roadmap: [],
  isLoading: false,
  loadingMessage: '',
  mode: 'individual',
  demoMode: false,
  error: null,
  members: [],
  selectedMemberId: null,

  setLanguage: (lang: Language) => set({ language: lang }),

  setProfile: (profile: UserProfile) => {
    const score = calculateShaktiScore(profile);
    const schemes = getSchemes(profile, score.total);
    set({ profile, score, schemes });
    localStorage.setItem('onestop_profile', encrypt(profile));
  },

  updateProfile: (key: keyof UserProfile, value: any) => {
    const current = get().profile;
    if (!current) return;
    const updated = { ...current, [key]: value };
    const score = calculateShaktiScore(updated);
    const schemes = getSchemes(updated, score.total);
    set({ profile: updated, score, schemes });
  },

  updateSlider: (key: keyof UserProfile, value: number) => {
    const current = get().profile;
    if (!current) return;
    const updated = { ...current, [key]: value };
    const score = calculateShaktiScore(updated);
    const schemes = getSchemes(updated, score.total);
    set({ profile: updated, score, schemes });
  },

  computeScore: async () => {
    const profile = get().profile;
    if (!profile) return;
    set({ isLoading: true, loadingMessage: 'Computing Shakti Score...' });
    await new Promise(r => setTimeout(r, 800));
    const score = calculateShaktiScore(profile);
    const schemes = getSchemes(profile, score.total);
    set({ score, schemes, isLoading: false });
  },

  setMode: (mode: 'individual' | 'group') => set({ mode }),
  setDemoMode: (demoMode: boolean) => set({ demoMode }),

  loadDemoProfile: () => {
    const profile = { ...KAMALA_PROFILE };
    const score = calculateShaktiScore(profile);
    const schemes = getSchemes(profile, score.total);
    set({ profile, score, schemes, demoMode: true, language: 'kn' });
  },

  reset: () => {
    localStorage.removeItem('onestop_profile');
    set({ profile: null, score: null, schemes: [], demoMode: false });
  },

  // SHG Operator Mode
  addMember: (profile) => {
    set((state) => ({
      members: [...state.members, profile],
      selectedMemberId: profile.id,
      profile: profile
    }));
    get().computeScore();
  },

  selectMember: (id) => {
    const member = get().members.find(m => m.id === id);
    set({ selectedMemberId: id, profile: member || null });
    if (member) get().computeScore();
  },

  updateMember: (id, key, value) => {
    set((state) => ({
      members: state.members.map(m => m.id === id ? { ...m, [key]: value } : m)
    }));
    if (get().selectedMemberId === id) {
      get().updateProfile(key, value);
    }
  }
}));
