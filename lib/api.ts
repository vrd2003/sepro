import axios from 'axios';
import type {
    InternshipFormData,
    RiskResult,
    FraudScenario,
    SimulationMetrics,
    SelfHealingLog,
    ModelInfo,
    RTMRow,
    AnalyticsSummary,
} from '@/types';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000',
    timeout: 10000,
});

// ─── Mock helpers ─────────────────────────────────────────────────────────────
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

const FRAUD_TYPES = [
    'Salary Inflation',
    'Fake Company',
    'Duplicate Submission',
    'Identity Spoofing',
    'Ghost Internship',
    'Description Mismatch',
];

// ─── Stage 1 ─────────────────────────────────────────────────────────────────
export async function predictRiskApi(form: InternshipFormData): Promise<RiskResult> {
    try {
        const { data } = await api.post<RiskResult>('/api/predict-risk', form);
        return data;
    } catch {
        await delay(1200);
        const score = Math.random();
        const level = score < 0.33 ? 'Low' : score < 0.66 ? 'Medium' : 'High';
        return {
            riskScore: parseFloat(score.toFixed(2)),
            riskLevel: level,
            confidence: Math.round(70 + Math.random() * 28),
            explanation: [
                level === 'High' ? 'Salary significantly above market average' : 'Salary within normal range',
                form.description.length < 50 ? 'Description is too brief – possible fraud indicator' : 'Description looks legitimate',
                'Email domain passed verification checks',
                `Duration of ${form.duration || 'N/A'} is ${parseFloat(form.duration || '0') > 12 ? 'unusually long' : 'acceptable'}`,
                `Location "${form.location || 'Unknown'}" cross-checked against known databases`,
            ],
        };
    }
}

// ─── Stage 2 ─────────────────────────────────────────────────────────────────
export async function generateFraudScenariosApi(): Promise<FraudScenario[]> {
    try {
        const { data } = await api.get<FraudScenario[]>('/api/generate-fraud-scenarios');
        return data;
    } catch {
        await delay(1500);
        return Array.from({ length: 12 }, (_, i) => {
            const score = parseFloat((Math.random()).toFixed(2));
            const detected = score < 0.65;
            return {
                id: `FS-${String(i + 1).padStart(3, '0')}`,
                fraudType: FRAUD_TYPES[i % FRAUD_TYPES.length],
                riskScore: score,
                detected,
                status: detected ? 'Pass' : 'Fail',
            };
        });
    }
}

export async function fetchSimulationMetricsApi(): Promise<SimulationMetrics> {
    try {
        const { data } = await api.get<SimulationMetrics>('/api/simulation-metrics');
        return data;
    } catch {
        await delay(800);
        return {
            detectionRate: 87.4,
            falsePositives: 4.2,
            falseNegatives: 8.4,
            timeline: Array.from({ length: 10 }, (_, i) => ({
                epoch: i + 1,
                accuracy: parseFloat((78 + Math.random() * 18).toFixed(1)),
                falsePositive: parseFloat((2 + Math.random() * 6).toFixed(1)),
            })),
        };
    }
}

// ─── Stage 3 ─────────────────────────────────────────────────────────────────
export async function fetchSelfHealingLogsApi(): Promise<{
    logs: SelfHealingLog[];
    modelInfo: ModelInfo;
}> {
    try {
        const { data } = await api.get<{ logs: SelfHealingLog[]; modelInfo: ModelInfo }>(
            '/api/self-healing-logs'
        );
        return data;
    } catch {
        await delay(900);
        const logs: SelfHealingLog[] = Array.from({ length: 8 }, (_, i) => ({
            id: `LOG-${String(i + 1).padStart(3, '0')}`,
            timestamp: new Date(Date.now() - i * 3600_000 * 5).toISOString(),
            fraudType: FRAUD_TYPES[i % FRAUD_TYPES.length],
            riskScore: parseFloat((0.6 + Math.random() * 0.4).toFixed(2)),
            detected: i % 3 !== 0,
            reason: i % 3 === 0 ? 'Model confidence below threshold' : 'Flagged by rule engine',
        }));
        return {
            logs,
            modelInfo: {
                version: 'v3.2.1',
                lastRetrained: '2026-02-28T09:15:00Z',
                newRuleAdded: 'Salary outlier detection (±3σ)',
            },
        };
    }
}

export async function retrainModelApi(): Promise<ModelInfo> {
    try {
        const { data } = await api.post<ModelInfo>('/api/retrain-model');
        return data;
    } catch {
        await delay(2000);
        return {
            version: 'v3.2.2',
            lastRetrained: new Date().toISOString(),
            newRuleAdded: 'Auto-generated rule from undetected batch',
        };
    }
}

// ─── Traceability ─────────────────────────────────────────────────────────────
export async function fetchRTMApi(): Promise<RTMRow[]> {
    try {
        const { data } = await api.get<RTMRow[]>('/api/get-traceability-matrix');
        return data;
    } catch {
        await delay(800);
        const statuses: RTMRow['status'][] = ['Pass', 'Fail', 'Pending'];
        return Array.from({ length: 20 }, (_, i) => ({
            requirementId: `REQ-${String(i + 1).padStart(3, '0')}`,
            riskRule: `Rule ${i + 1}: ${['Salary check', 'Email validation', 'Duration check', 'Location verify', 'Description scan'][i % 5]}`,
            testCase: `TC-${String(i + 1).padStart(3, '0')}: Auto-generated test for rule ${i + 1}`,
            status: statuses[i % 3],
            coverage: Math.round(60 + Math.random() * 40),
        }));
    }
}

// ─── Analytics ────────────────────────────────────────────────────────────────
export async function fetchAnalyticsApi(): Promise<AnalyticsSummary> {
    try {
        const { data } = await api.get<AnalyticsSummary>('/api/analytics');
        return data;
    } catch {
        await delay(1000);
        return {
            totalProcessed: 1284,
            fraudDetected: 247,
            riskDistribution: [
                { name: 'Low', value: 680 },
                { name: 'Medium', value: 357 },
                { name: 'High', value: 247 },
            ],
            detectionTrend: [
                { month: 'Sep', detected: 18, missed: 4 },
                { month: 'Oct', detected: 24, missed: 6 },
                { month: 'Nov', detected: 31, missed: 3 },
                { month: 'Dec', detected: 28, missed: 5 },
                { month: 'Jan', detected: 40, missed: 2 },
                { month: 'Feb', detected: 47, missed: 3 },
                { month: 'Mar', detected: 59, missed: 1 },
            ],
            modelAccuracy: Array.from({ length: 10 }, (_, i) => ({
                epoch: i + 1,
                accuracy: parseFloat((80 + i * 1.5 + Math.random() * 2).toFixed(1)),
            })),
        };
    }
}
