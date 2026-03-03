import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
    subtitle?: string;
    actions?: React.ReactNode;
}

export function Card({ children, className, title, subtitle, actions }: CardProps) {
    return (
        <div
            className={cn(
                'rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 p-6',
                className
            )}
        >
            {(title || actions) && (
                <div className="flex items-start justify-between mb-4">
                    <div>
                        {title && (
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
                        )}
                        {subtitle && (
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>
                        )}
                    </div>
                    {actions && <div className="ml-4 flex items-center gap-2">{actions}</div>}
                </div>
            )}
            {children}
        </div>
    );
}

export function StatCard({
    label,
    value,
    sub,
    icon,
    colorClass = 'text-indigo-600 dark:text-indigo-400',
}: {
    label: string;
    value: string | number;
    sub?: string;
    icon?: React.ReactNode;
    colorClass?: string;
}) {
    return (
        <div className="rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 p-5 flex items-center gap-4">
            {icon && (
                <div className={cn('text-3xl', colorClass)}>{icon}</div>
            )}
            <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
                <p className={cn('text-2xl font-bold', colorClass)}>{value}</p>
                {sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{sub}</p>}
            </div>
        </div>
    );
}
