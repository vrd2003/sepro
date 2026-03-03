'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    FileSearch,
    Zap,
    RefreshCw,
    GitBranch,
    BarChart2,
    Shield,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSystemStore } from '@/store/useSystemStore';

const navItems = [
    { href: '/post-internship', label: 'Risk Analysis', icon: FileSearch },
    { href: '/simulation', label: 'Fraud Simulation', icon: Zap },
    { href: '/self-healing', label: 'Self-Healing', icon: RefreshCw },
    { href: '/traceability', label: 'Traceability', icon: GitBranch },
    { href: '/analytics', label: 'Analytics', icon: BarChart2 },
];

const roleColors: Record<string, string> = {
    admin:
        'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
    recruiter:
        'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
    qa: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
};

export function Sidebar() {
    const pathname = usePathname();
    const role = useSystemStore((s) => s.role);

    return (
        <aside className="fixed left-0 top-0 h-full w-60 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col z-30 transition-colors duration-200">
            {/* Brand */}
            <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-200 dark:border-slate-800">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-sm">
                    <Shield className="w-4 h-4 text-white" />
                </div>
                <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-none">
                        FraudGuard
                    </p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                        AI Risk Platform
                    </p>
                </div>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
                {navItems.map(({ href, label, icon: Icon }) => {
                    const active =
                        pathname === href || pathname.startsWith(href + '/');
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={cn(
                                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150',
                                active
                                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                            )}
                        >
                            <Icon
                                className={cn(
                                    'w-4 h-4 flex-shrink-0',
                                    active
                                        ? 'text-indigo-600 dark:text-indigo-400'
                                        : 'text-slate-400 dark:text-slate-500'
                                )}
                            />
                            {label}
                            {active && (
                                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Role badge */}
            <div className="px-4 py-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center">
                        <LayoutDashboard className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-500 dark:text-slate-400">Signed in as</p>
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 capitalize">
                            {role}
                        </p>
                    </div>
                    <span
                        className={cn(
                            'text-[10px] font-bold px-1.5 py-0.5 rounded-md capitalize',
                            roleColors[role]
                        )}
                    >
                        {role}
                    </span>
                </div>
            </div>
        </aside>
    );
}
