export enum DiagnosticStep {
  INTRO = 'INTRO',
  Q1_IDENTITY = 'Q1_IDENTITY',
  Q2_ASSETS = 'Q2_ASSETS',
  Q3_PIPELINE = 'Q3_PIPELINE',
  Q4_ARCHITECTURE = 'Q4_ARCHITECTURE',
  Q5_VALUATION = 'Q5_VALUATION',
  Q6_URGENCY = 'Q6_URGENCY',
  Q7_METHODOLOGY = 'Q7_METHODOLOGY',
  LEAD_CAPTURE = 'LEAD_CAPTURE',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
}

export interface DiagnosticState {
  step: DiagnosticStep;
  score: number;
  answers: {
    identity?: 'Task-Based' | 'Outcome-Based';
    assets?: 'Reactive' | 'Maintenance' | 'Strategic';
    pipeline?: 'Job Boards' | 'Systematic Outreach';
    architecture?: 'No' | 'Vague' | 'Architected';
    valuation?: 'Under $100k' | '$100k–$400k' | '$400k+';
    urgency?: 'Immediate' | 'Active' | 'Passive';
    methodology?: 'Alone' | 'Ad-Hoc Help' | 'Coached' | 'Represented';
  };
  leadInfo: {
    firstName: string;
    email: string;
  };
}

export enum ResultType {
  EXPOSURE_RISK = 'Exposure Risk', // 0-39
  LEVERAGE_GAP = 'Leverage Gap', // 40-74
  HIGH_POTENTIAL = 'High Potential / Low Architecture', // 75-100 (Effective max 80 based on logic)
}