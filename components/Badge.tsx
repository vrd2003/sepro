import React from 'react';
import { cn } from '@/lib/utils';

type BadgeVariant = 'low' | 'medium' | 'high' | 'pass' | 'fail' | 'pending' | 'default';

interface BadgeProps {
    variant?: BadgeVariant;
    children: React.ReactNode;
    className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
    low: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 ring-1 ring-emerald-200 dark:ring-emerald-800',
    medium: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 ring-1 ring-amber-200 dark:ring-amber-800',
    high: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300 ring-1 ring-red-200 dark:ring-red-800',
    pass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 ring-1 ring-emerald-200 dark:ring-emerald-800',
    fail: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300 ring-1 ring-red-200 dark:ring-red-800',
    pending: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300 ring-1 ring-sky-200 dark:ring-sky-800',
    default: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300 ring-1 ring-slate-200 dark:ring-slate-600',
};

export function Badge({ variant = 'default', children, className }: BadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide',
                variantClasses[variant],
                className
            )}
        >
            {children}
        </span>
    );
}

export function riskBadgeVariant(level: string): BadgeVariant {
    const l = level.toLowerCase();
    if (l === 'low') return 'low';
    if (l === 'medium') return 'medium';
    if (l === 'high') return 'high';
    return 'default';
}

export function statusBadgeVariant(s: string): BadgeVariant {
    const v = s.toLowerCase();
    if (v === 'pass') return 'pass';
    if (v === 'fail') return 'fail';
    if (v === 'pending') return 'pending';
    return 'default';
}
