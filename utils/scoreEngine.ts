
import { UserProfile, ShaktiScore, ScoreTier, ScoreBreakdown } from '../types';

export const WEIGHTS = {
  savingsDiscipline: 0.25,
  communityTrust: 0.25,
  paymentConsistency: 0.20,
  debtHealth: 0.15,
  bankingAccess: 0.10,
  workStability: 0.05
};

export const calculateShaktiScore = (profile: UserProfile): ShaktiScore => {
  const {
    weeklySavings = 0,
    shgMonths = 0,
    chitFundCycles = 0,
    billConsistency = 80,
    informalDebt = 0,
    bankAccount = 'pmjdy',
    monthlyIncome = [5000, 5000, 5000, 5000, 5000, 5000, 5000, 5000, 5000, 5000, 5000, 5000]
  } = profile || {};

  // Savings Discipline
  const baseSavings = Math.min(100, (weeklySavings / 500) * 100);
  const consistencyBonus = shgMonths > 12 ? 15 : shgMonths > 6 ? 8 : 0;
  const savingsDiscipline = Math.min(100, baseSavings + consistencyBonus);

  // Community Trust
  const shgScore = Math.min(60, (shgMonths / 36) * 60);
  const chitScore = Math.min(40, chitFundCycles * 15);
  const communityTrust = shgScore + chitScore;

  // Payment Consistency
  const paymentConsistency = billConsistency;

  // Debt Health
  const incomeProxy = weeklySavings * 4.33 * 2;
  let debtHealth = 100;
  if (informalDebt > 0) {
    const debtRatio = informalDebt / (incomeProxy * 6);
    debtHealth = Math.max(0, Math.round((1 - debtRatio) * 100));
  }

  // Banking Access
  let bankingAccess = 0;
  if (bankAccount === 'regular') bankingAccess = 100;
  else if (bankAccount === 'pmjdy') bankingAccess = 65;

  // Work Stability
  const nonZeroMonths = monthlyIncome.filter(m => m > 0).length;
  const workStability = Math.round((nonZeroMonths / 12) * 100);

  const breakdown: ScoreBreakdown = {
    savingsDiscipline,
    communityTrust,
    paymentConsistency,
    debtHealth,
    bankingAccess,
    workStability
  };

  const total = Math.round(
    savingsDiscipline * WEIGHTS.savingsDiscipline +
    communityTrust * WEIGHTS.communityTrust +
    paymentConsistency * WEIGHTS.paymentConsistency +
    debtHealth * WEIGHTS.debtHealth +
    bankingAccess * WEIGHTS.bankingAccess +
    workStability * WEIGHTS.workStability
  );

  let tier: ScoreTier = 'starting';
  if (total >= 75) tier = 'ready';
  else if (total >= 50) tier = 'building';
  else if (total >= 30) tier = 'developing';

  return {
    total,
    tier,
    breakdown,
    computedAt: new Date().toISOString()
  };
};
