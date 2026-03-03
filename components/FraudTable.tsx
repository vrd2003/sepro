'use client';
import { useSimulationStore } from '@/store/useSimulationStore';
import { Badge, statusBadgeVariant } from './Badge';
import { SkeletonRow } from './LoadingSpinner';

export function FraudTable() {
    const { scenarios, loading } = useSimulationStore();

    return (
        <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
            <table className="w-full text-sm">
                <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900/50 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        <th className="text-left px-4 py-3 font-semibold">Scenario ID</th>
                        <th className="text-left px-4 py-3 font-semibold">Fraud Type</th>
                        <th className="text-left px-4 py-3 font-semibold">Risk Score</th>
                        <th className="text-left px-4 py-3 font-semibold">Detected?</th>
                        <th className="text-left px-4 py-3 font-semibold">Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {loading ? (
                        Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} cols={5} />)
                    ) : scenarios.length === 0 ? (
                        <tr>
                            <td colSpan={5} className="px-4 py-10 text-center text-slate-400 dark:text-slate-500">
                                Click &quot;Generate Fraud Scenarios&quot; to begin simulation
                            </td>
                        </tr>
                    ) : (
                        scenarios.map((s) => (
                            <tr
                                key={s.id}
                                className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                            >
                                <td className="px-4 py-3 font-mono text-indigo-600 dark:text-indigo-400">
                                    {s.id}
                                </td>
                                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{s.fraudType}</td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <div className="flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-slate-700 max-w-[80px]">
                                            <div
                                                className={`h-1.5 rounded-full ${s.riskScore > 0.66 ? 'bg-red-500' : s.riskScore > 0.33 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                                                style={{ width: `${s.riskScore * 100}%` }}
                                            />
                                        </div>
                                        <span className="text-slate-600 dark:text-slate-400 font-mono text-xs">
                                            {s.riskScore.toFixed(2)}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    <span
                                        className={`text-xs font-semibold ${s.detected ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}
                                    >
                                        {s.detected ? '✓ Yes' : '✗ No'}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <Badge variant={statusBadgeVariant(s.status)}>{s.status}</Badge>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
