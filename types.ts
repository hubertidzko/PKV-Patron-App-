
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface InsuranceData {
  provider: string;
  planName: string;
  deductible: number; // Selbstbehalt
  hasDental: boolean;
  hasVisual: boolean;
  hasInpatient: boolean;
  premiumMonthly: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

export interface AnalysisResult {
  type: string;
  amount: string;
  date: string;
  summary: string;
  confidence: number;
}
