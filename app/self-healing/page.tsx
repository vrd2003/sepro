'use client';
import { useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';
import { SelfHealingLogs } from '@/components/SelfHealingLogs';
import { useSystemStore } from '@/store/useSystemStore';

export default function SelfHealingPage() {
    const { fetchSelfHealingLogs, logsLoading } = useSystemStore();

    useEffect(() => {
        fetchSelfHealingLogs();
    }, [fetchSelfHealingLogs]);

    return (
        <main className="flex-1 flex flex-col">
            <Navbar
                title="Self-Healing System"
                subtitle="Stage 3 – Monitor undetected fraud and trigger model retraining"
            />
            <div className="p-6 space-y-6 flex-1">
                <Card
                    title="Undetected Fraud Logs"
                    subtitle="Rows highlighted in red indicate failed detections passed to the self-healing pipeline"
                >
                    <SelfHealingLogs />
                </Card>
            </div>
        </main>
    );
}
