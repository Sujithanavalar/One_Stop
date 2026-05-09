
export type Language = 'en' | 'kn' | 'hi' | 'ta' | 'te' | 'bn' | 'mr'
export type WorkType = 'domestic' | 'daily_wage' | 'vendor' | 'artisan' | 'agricultural' | 'shg_enterprise'
export type ScoreTier = 'starting' | 'developing' | 'building' | 'ready'
export type SchemeStatus = 'eligible' | 'partial' | 'ineligible'
export type BankAccount = 'none' | 'pmjdy' | 'regular'
export type IncomeArchetype = 'agricultural' | 'artisan' | 'domestic_variable' | 'daily_wage'

export type Gender = 'female' | 'male' | 'other'
export type Caste = 'general' | 'sc' | 'st' | 'obc'
export type BusinessStatus = 'new' | 'existing' | 'none'

export interface AuthUser {
  id: string
  phone: string
  name?: string
  registeredAt: string
}

export interface UserProfile {
  id: string
  name: string
  age: number
  gender: Gender
  district: string
  state: string
  locationType: 'urban' | 'rural'
  incomeLevel: number
  workType: WorkType
  caste: Caste
  businessStatus: BusinessStatus
  annualTurnover: number
  weeklySavings: number
  shgMonths: number
  chitFundCycles: number
  billConsistency: number
  informalDebt: number
  bankAccount: BankAccount
  monthlyIncome: number[]
  incomeArchetype: IncomeArchetype
  hasAadhaar: boolean
  hasPanCard: boolean
  hasRationCard: boolean
  hasSHGPassbook: boolean
  hasVoterId: boolean
  hasEshram: boolean
  language: Language
  providedDocs: string[] // List of document IDs the user has
  createdAt: string
  encryptedAt?: string
}

export interface ScoreBreakdown {
  savingsDiscipline: number
  communityTrust: number
  paymentConsistency: number
  debtHealth: number
  bankingAccess: number
  workStability: number
}

export interface ShaktiScore {
  total: number
  tier: ScoreTier
  breakdown: ScoreBreakdown
  previousScore?: number
  computedAt: string
}

export interface SchemeRequirement {
  id: string
  label: string
  met: boolean
  docNeeded?: string
  howToGet?: string
  authority?: string
  estimatedTime?: string
  fees?: number
}

export interface Scheme {
  id: string
  name: string
  fullName: string
  ministry: string
  description: string
  maxAmount: number
  interestRate: number
  tenureMonths: number
  minScore: number
  status: SchemeStatus
  requirements: SchemeRequirement[]
  requiredDocs: string[] // List of document IDs required
  benefits: string[]
  applyUrl: string
  helplineNumber: string
  icon: string
  colorClass: string
  probability?: number // 0-100
}

export interface RoadmapAction {
  id: string
  horizon: 'week' | 'month' | 'day60'
  title: string
  detail: string
  location?: string
  distanceKm?: number
  estimatedMinutes?: number
  scoreImpact: number
  unlocks?: string
  color: string
  icon: string
}

export interface VoiceParseResult {
  weeklySavings?: number
  shgMonths?: number
  chitFundCycles?: number
  billConsistency?: number
  informalDebt?: number
  workType?: WorkType
  district?: string
  confidence: number
  rawText: string
  language: Language
}

export interface AppState {
  // Auth
  isAuthenticated: boolean
  authUser: AuthUser | null
  registerUser: (name: string, phone: string) => Promise<void>
  logout: () => void

  language: Language
  profile: UserProfile | null
  score: ShaktiScore | null
  schemes: Scheme[]
  roadmap: RoadmapAction[]
  isLoading: boolean
  loadingMessage: string
  mode: 'individual' | 'group'
  demoMode: boolean
  error: string | null

  setLanguage: (lang: Language) => void
  setProfile: (p: UserProfile) => void
  updateProfile: (key: keyof UserProfile, value: unknown) => void
  computeScore: () => Promise<void>
  updateSlider: (key: keyof UserProfile, value: number) => void
  setMode: (m: 'individual' | 'group') => void
  setDemoMode: (d: boolean) => void
  loadDemoProfile: () => void
  reset: () => void

  // SHG Operator Mode
  members: UserProfile[]
  selectedMemberId: string | null
  addMember: (p: UserProfile) => void
  selectMember: (id: string | null) => void
  updateMember: (id: string, key: keyof UserProfile, value: unknown) => void
}
