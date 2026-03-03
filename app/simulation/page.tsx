'use client';
import { useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card, StatCard } from '@/components/Card';
import { FraudTable } from '@/components/FraudTable';
import { MetricsChart } from '@/components/MetricsChart';
import { useSimulationStore } from '@/store/useSimulationStore';
import { Zap, Target, AlertCircle, TrendingDown } from 'lucide-react';

export default function SimulationPage() {
    const { scenarios, metrics, loading, generateScenarios, fetchMetrics } =
        useSimulationStore();

    const handleGenerate = async () => {
        await generateScenarios();
        await fetchMetrics();
    };

    return (
        <main className="flex-1 flex flex-col">
            <Navbar
                title="Generative AI Fraud Simulation"
                subtitle="Stage 2 – Simulate fraud scenarios and evaluate detection accuracy"
            />
            <div className="p-6 space-y-6 flex-1">
                {/* Action */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold rounded-xl transition-all shadow-sm hover:shadow-md active:scale-[0.98]"
                    >
                        <Zap className="w-4 h-4" />
                        {loading ? 'Generating…' : 'Generate Fraud Scenarios'}
                    </button>
                    {scenarios.length > 0 && (
                        <span className="text-sm text-slate-500 dark:text-slate-400">
                            {scenarios.length} scenarios loaded
                        </span>
                    )}
                </div>

                {/* Metrics cards */}
                {metrics && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fadein">
                        <StatCard
                            label="Detection Rate"
                            value={`${metrics.detectionRate}%`}
                            icon={<Target />}
                            colorClass="text-emerald-600 dark:text-emerald-400"
                        />
                        <StatCard
                            label="False Positives"
                            value={`${metrics.falsePositives}%`}
                            icon={<AlertCircle />}
                            colorClass="text-amber-500 dark:text-amber-400"
                        />
                        <StatCard
                            label="False Negatives"
                            value={`${metrics.falseNegatives}%`}
                            icon={<TrendingDown />}
                            colorClass="text-red-500 dark:text-red-400"
                        />
                    </div>
                )}

                {/* Scenario table */}
                <Card title="Fraud Scenarios" subtitle="AI-generated fraud simulation results">
                    <FraudTable />
                </Card>

                {/* Chart */}
                {metrics && (
                    <Card
                        title="Detection Performance Over Time"
                        subtitle="Accuracy vs. false positive rate across training epochs"
                    >
                        <MetricsChart />
                    </Card>
                )}
            </div>
        </main>
    );
}
