'use client';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';
import { InternshipForm } from '@/components/InternshipForm';
import { RiskScoreCard } from '@/components/RiskScoreCard';
import { MitigationPanel } from '@/components/MitigationPanel';
import { useRiskStore } from '@/store/useRiskStore';

export default function PostInternshipPage() {
    const riskResult = useRiskStore((s) => s.riskResult);

    return (
        <main className="flex-1 flex flex-col">
            <Navbar
                title="Predictive Risk Analysis"
                subtitle="Stage 1 – Analyse internship postings for fraud risk"
            />
            <div className="p-6 flex-1">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl">
                    {/* Form */}
                    <Card title="Internship Details" subtitle="Fill in the posting information below">
                        <InternshipForm />
                    </Card>

                    {/* Results */}
                    <div className="space-y-4">
                        <Card title="Risk Assessment" subtitle="AI-generated risk score and explanation">
                            <RiskScoreCard />
                        </Card>
                        {riskResult && <MitigationPanel />}
                    </div>
                </div>
            </div>
        </main>
    );
}
