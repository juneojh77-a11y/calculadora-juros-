
export enum PeriodType {
  DAILY = 'daily',
  MONTHLY = 'monthly',
  YEARLY = 'yearly'
}

export interface CalculationResult {
  totalInvested: number;
  totalInterest: number;
  finalAmount: number;
  chartData: Array<{
    period: number;
    total: number;
    invested: number;
    interest: number;
  }>;
}

export interface CalculationInput {
  initialAmount: number;
  monthlyContribution: number;
  interestRate: number;
  period: number;
  periodType: PeriodType;
  rateType: PeriodType;
}
