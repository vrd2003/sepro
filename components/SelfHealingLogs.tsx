'use client';
import { useState } from 'react';
import { useSystemStore } from '@/store/useSystemStore';
import { Badge, statusBadgeVariant } from './Badge';
import { SkeletonRow } from './LoadingSpinner';
import { RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

export function SelfHealingLogs() {
    const { selfHealingLogs, modelInfo, logsLoading, retraining, retrainModel } =
        useSystemStore();

    return (
        <div className="space-y-6">
            {/* Logs table */}
            <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-slate-50 dark:bg-slate-900/50 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            <th className="text-left px-4 py-3 font-semibold">Log ID</th>
                            <th className="text-left px-4 py-3 font-semibold">Timestamp</th>
                            <th className="text-left px-4 py-3 font-semibold">Fraud Type</th>
                            <th className="text-left px-4 py-3 font-semibold">Risk Score</th>
                            <th className="text-left px-4 py-3 font-semibold">Detected</th>
                            <th className="text-left px-4 py-3 font-semibold">Reason</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {logsLoading ? (
                            Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} cols={6} />)
                        ) : selfHealingLogs.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-4 py-10 text-center text-slate-400 dark:text-slate-500"
                                >
                                    No self-healing logs available
                                </td>
                            </tr>
                        ) : (
                            selfHealingLogs.map((log) => (
                                <tr
                                    key={log.id}
                                    className={`transition-colors ${!log.detected
                                            ? 'bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20'
                                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                                        }`}
                                >
                                    <td className="px-4 py-3 font-mono text-indigo-600 dark:text-indigo-400 text-xs">
                                        {log.id}
                                    </td>
                                    <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                                        {new Date(log.timestamp).toLocaleString()}
                                    </td>
                                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{log.fraudType}</td>
                                    <td className="px-4 py-3 font-mono text-sm">{log.riskScore.toFixed(2)}</td>
                                    <td className="px-4 py-3">
                                        <Badge variant={log.detected ? 'pass' : 'fail'}>
                                            {log.detected ? 'Yes' : 'No'}
                                        </Badge>
                                    </td>
                                    <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">
                                        {log.reason}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Model update panel */}
            {modelInfo && (
                <div className="rounded-2xl border border-indigo-100 dark:border-indigo-800/50 bg-indigo-50 dark:bg-indigo-900/20 p-5">
                    <h3 className="text-sm font-bold text-indigo-700 dark:text-indigo-300 mb-3">
                        🤖 Model Status
                    </h3>
                    <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                        {[
                            { label: 'Version', value: modelInfo.version },
                            {
                                label: 'Last Retrained',
                                value: new Date(modelInfo.lastRetrained).toLocaleString(),
                            },
                            { label: 'Latest Rule', value: modelInfo.newRuleAdded },
                        ].map(({ label, value }) => (
                            <div key={label}>
                                <p className="text-xs text-indigo-500 dark:text-indigo-400">{label}</p>
                                <p className="text-sm font-semibold text-indigo-900 dark:text-indigo-200 mt-0.5">
                                    {value}
                                </p>
                            </div>
                        ))}
                    </dl>
                    <button
                        onClick={retrainModel}
                        disabled={retraining}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-semibold rounded-xl transition-all shadow-sm"
                    >
                        <RefreshCw className={`w-4 h-4 ${retraining ? 'animate-spin' : ''}`} />
                        {retraining ? 'Retraining…' : 'Trigger Retrain'}
                    </button>
                </div>
            )}
        </div>
    );
}
