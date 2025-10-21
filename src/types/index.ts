export interface IdeaSubmission {
  id: string;
  userId: string;
  ideaDescription: string;
  problemStatement: string;
  targetAudience: string;
  valueProposition: string;
  viabilityScore?: number;
  feedbackReport?: string;
  validationReport?: ValidationReport;
  timestamp: Date;
}

export interface ValidationReport {
  viabilityScore: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}

export interface MVPOption {
  id: string;
  title: string;
  description: string;
  effort: 'Low' | 'Medium' | 'High';
  timeline: string;
  revenueModel: string;
  features: string[];
}

export interface MVPBlueprint {
  id: string;
  ideaSubmissionId: string;
  mvpOption1: string;
  mvpOption2: string;
  mvpOption3: string;
  revenueModel1: string;
  revenueModel2: string;
  revenueModel3: string;
  timestamp: Date;
}

export interface PaymentTransaction {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  serviceType: string;
  transactionHash: string;
  timestamp: Date;
}