'use client';
import { useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';
import { RTMTable } from '@/components/RTMTable';
import { useSystemStore } from '@/store/useSystemStore';

export default function TraceabilityPage() {
    const { fetchRTM } = useSystemStore();

    useEffect(() => {
        fetchRTM();
    }, [fetchRTM]);

    return (
        <main className="flex-1 flex flex-col">
            <Navbar
                title="Automated Traceability Matrix"
                subtitle="Requirement-to-test traceability with coverage metrics"
            />
            <div className="p-6 flex-1">
                <Card
                    title="Requirements Traceability Matrix"
                    subtitle="Auto-generated test cases mapped to risk rules and requirements"
                >
                    <RTMTable />
                </Card>
            </div>
        </main>
    );
}
