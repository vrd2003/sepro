'use client';
import { useRiskStore } from '@/store/useRiskStore';
import { Badge, riskBadgeVariant } from './Badge';
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

export function RiskScoreCard() {
    const { riskResult, error } = useRiskStore();

    if (error) {
        return (
            <div className="rounded-2xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-6 transition-colors duration-200">
                <div className="flex items-center gap-3">
                    <XCircle className="w-5 h-5 text-red-500" />
                    <p className="text-sm font-semibold text-red-700 dark:text-red-300">
                        Prediction Error
                    </p>
                </div>
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
        );
    }

    if (!riskResult) {
        return (
            <div className="rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 p-8 flex flex-col items-center justify-center text-center gap-3 min-h-[200px] transition-colors duration-200">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center">
                    <span className="text-2xl">🔮</span>
                </div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Submit the form to see risk prediction results
                </p>
            </div>
        );
    }

    const { riskScore, riskLevel, confidence, explanation } = riskResult;
    const pct = Math.round(riskScore * 100);

    const gaugeColor =
        riskLevel === 'Low'
            ? 'bg-emerald-500'
            : riskLevel === 'Medium'
                ? 'bg-amber-500'
                : 'bg-red-500';

    return (
        <div className="space-y-5 animate-fadein">
            {/* Score row */}
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                        Risk Score
                    </p>
                    <p className="text-5xl font-extrabold text-slate-900 dark:text-white mt-1">
                        {riskScore.toFixed(2)}
                    </p>
                </div>
                <Badge variant={riskBadgeVariant(riskLevel)} className="text-sm px-4 py-1.5">
                    {riskLevel} Risk
                </Badge>
            </div>

            {/* Progress bar */}
            <div>
                <div className="flex justify-between text-xs text-slate-400 dark:text-slate-500 mb-1.5">
                    <span>0</span>
                    <span>Risk Score</span>
                    <span>1</span>
                </div>
                <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                    <div
                        className={`h-full rounded-full transition-all duration-700 ${gaugeColor}`}
                        style={{ width: `${pct}%` }}
                    />
                </div>
            </div>

            {/* Confidence */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 transition-colors duration-200">
                <div className="text-2xl">🎯</div>
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500">Model Confidence</p>
                    <p className="text-lg font-bold text-slate-800 dark:text-slate-100">{confidence}%</p>
                </div>
            </div>

            {/* Explanations */}
            <div>
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                    Explanation
                </p>
                <ul className="space-y-2">
                    {explanation.map((item, i) => (
                        <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                        >
                            {riskLevel === 'Low' ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                            ) : riskLevel === 'Medium' ? (
                                <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                            ) : (
                                <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                            )}
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
