// ─── User / Roles ───────────────────────────────────────────────────────────
export type UserRole = 'admin' | 'recruiter' | 'qa';

// ─── Stage 1 – Predictive Risk Analysis ─────────────────────────────────────
export interface InternshipFormData {
  companyName: string;
  email: string;
  salary: string;
  description: string;
  duration: string;
  location: string;
}

export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface RiskResult {
  riskScore: number;          // 0 – 1
  riskLevel: RiskLevel;
  confidence: number;         // 0 – 100
  explanation: string[];
}

export type MitigationAction = 'Auto Approve' | 'Manual Review' | 'Reject / Flag';

export interface RiskStore {
  formData: InternshipFormData;
  riskResult: RiskResult | null;
  loading: boolean;
  error: string | null;
  setFormData: (data: Partial<InternshipFormData>) => void;
  predictRisk: () => Promise<void>;
  clearResult: () => void;
}

// ─── Stage 2 – Fraud Simulation ─────────────────────────────────────────────
export type FraudStatus = 'Pass' | 'Fail';

export interface FraudScenario {
  id: string;
  fraudType: string;
  riskScore: number;
  detected: boolean;
  status: FraudStatus;
}

export interface SimulationMetrics {
  detectionRate: number;
  falsePositives: number;
  falseNegatives: number;
  timeline: { epoch: number; accuracy: number; falsePositive: number }[];
}

export interface SimulationStore {
  scenarios: FraudScenario[];
  metrics: SimulationMetrics | null;
  loading: boolean;
  error: string | null;
  generateScenarios: () => Promise<void>;
  fetchMetrics: () => Promise<void>;
}

// ─── Stage 3 – Self-Healing ──────────────────────────────────────────────────
export interface SelfHealingLog {
  id: string;
  timestamp: string;
  fraudType: string;
  riskScore: number;
  detected: boolean;
  reason: string;
}

export interface ModelInfo {
  version: string;
  lastRetrained: string;
  newRuleAdded: string;
}

// ─── Traceability ────────────────────────────────────────────────────────────
export type RTMStatus = 'Pass' | 'Fail' | 'Pending';

export interface RTMRow {
  requirementId: string;
  riskRule: string;
  testCase: string;
  status: RTMStatus;
  coverage: number; // percentage
}

// ─── Analytics ───────────────────────────────────────────────────────────────
export interface RiskDistributionItem {
  name: RiskLevel;
  value: number;
}

export interface DetectionTrendItem {
  month: string;
  detected: number;
  missed: number;
}

export interface AccuracyItem {
  epoch: number;
  accuracy: number;
}

export interface AnalyticsSummary {
  totalProcessed: number;
  fraudDetected: number;
  riskDistribution: RiskDistributionItem[];
  detectionTrend: DetectionTrendItem[];
  modelAccuracy: AccuracyItem[];
}

// ─── Global System Store ──────────────────────────────────────────────────────
export interface SystemStore {
  darkMode: boolean;
  role: UserRole;
  selfHealingLogs: SelfHealingLog[];
  modelInfo: ModelInfo | null;
  rtmRows: RTMRow[];
  analyticsSummary: AnalyticsSummary | null;
  retraining: boolean;
  logsLoading: boolean;
  rtmLoading: boolean;
  analyticsLoading: boolean;
  toggleDarkMode: () => void;
  setRole: (role: UserRole) => void;
  fetchSelfHealingLogs: () => Promise<void>;
  retrainModel: () => Promise<void>;
  fetchRTM: () => Promise<void>;
  fetchAnalytics: () => Promise<void>;
}
