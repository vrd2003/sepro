'use client';
import { useRiskStore } from '@/store/useRiskStore';
import { CheckCircle2, Clock, XOctagon } from 'lucide-react';
import type { MitigationAction } from '@/types';

function getAction(level: string): MitigationAction {
    if (level === 'Low') return 'Auto Approve';
    if (level === 'Medium') return 'Manual Review';
    return 'Reject / Flag';
}

const actionConfig = {
    'Auto Approve': {
        icon: CheckCircle2,
        color: 'text-emerald-600 dark:text-emerald-400',
        bg: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800',
        btn: 'bg-emerald-600 hover:bg-emerald-700',
        description: 'This internship posting appears legitimate. It will be automatically approved and listed.',
    },
    'Manual Review': {
        icon: Clock,
        color: 'text-amber-600 dark:text-amber-400',
        bg: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800',
        btn: 'bg-amber-500 hover:bg-amber-600',
        description: 'Moderate risk detected. A human recruiter will review this posting before approval.',
    },
    'Reject / Flag': {
        icon: XOctagon,
        color: 'text-red-600 dark:text-red-400',
        bg: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
        btn: 'bg-red-600 hover:bg-red-700',
        description: 'High fraud risk detected. This posting has been flagged and will not be approved.',
    },
};

export function MitigationPanel() {
    const { riskResult, clearResult } = useRiskStore();

    if (!riskResult) return null;

    const action = getAction(riskResult.riskLevel);
    const cfg = actionConfig[action];
    const Icon = cfg.icon;

    return (
        <div className={`rounded-2xl border p-5 ${cfg.bg} animate-fadein`}>
            <div className="flex items-center gap-3 mb-3">
                <Icon className={`w-5 h-5 ${cfg.color}`} />
                <h3 className={`font-bold ${cfg.color}`}>{action}</h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{cfg.description}</p>
            <div className="flex gap-2">
                <button
                    className={`flex-1 py-2 rounded-xl text-white text-sm font-semibold transition-all ${cfg.btn} shadow-sm`}
                >
                    {action}
                </button>
                <button
                    onClick={clearResult}
                    className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
                >
                    Reset
                </button>
            </div>
        </div>
    );
}
