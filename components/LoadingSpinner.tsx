import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export function LoadingSpinner({ size = 'md', className }: LoadingSpinnerProps) {
    const sizeClasses = { sm: 'h-4 w-4', md: 'h-8 w-8', lg: 'h-12 w-12' };
    return (
        <div className={cn('flex items-center justify-center', className)}>
            <div
                className={cn(
                    'animate-spin rounded-full border-[3px] border-slate-200 border-t-indigo-500',
                    sizeClasses[size]
                )}
            />
        </div>
    );
}

export function PageLoader() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3">
            <LoadingSpinner size="lg" />
            <p className="text-sm text-slate-400 animate-pulse">Loading…</p>
        </div>
    );
}

export function SkeletonRow({ cols = 5 }: { cols?: number }) {
    return (
        <tr>
            {Array.from({ length: cols }).map((_, i) => (
                <td key={i} className="px-4 py-3">
                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse w-full" />
                </td>
            ))}
        </tr>
    );
}

export function SkeletonCard() {
    return (
        <div className="rounded-2xl bg-white dark:bg-slate-800 p-6 shadow-sm border border-slate-100 dark:border-slate-700 space-y-3">
            <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded animate-pulse w-1/3" />
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse w-3/4" />
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse w-1/2" />
        </div>
    );
}
