'use client';
import { Sun, Moon, ChevronDown } from 'lucide-react';
import { useSystemStore } from '@/store/useSystemStore';
import { cn } from '@/lib/utils';
import type { UserRole } from '@/types';

const roles: UserRole[] = ['admin', 'recruiter', 'qa'];

interface NavbarProps {
    title: string;
    subtitle?: string;
}

export function Navbar({ title, subtitle }: NavbarProps) {
    const { darkMode, toggleDarkMode, role, setRole } = useSystemStore();

    return (
        <header className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
            <div>
                <h1 className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-tight">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>
                )}
            </div>

            <div className="flex items-center gap-3">
                {/* Role switcher */}
                <div className="relative group">
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors duration-200">
                        <span className="capitalize">{role}</span>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                    </button>
                    {/* Dropdown */}
                    <div className="absolute right-0 mt-1.5 w-36 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-150 z-50 overflow-hidden">
                        {roles.map((r) => (
                            <button
                                key={r}
                                onClick={() => setRole(r)}
                                className={cn(
                                    'w-full text-left px-3 py-2.5 text-sm capitalize transition-colors duration-100',
                                    r === role
                                        ? 'text-indigo-600 dark:text-indigo-400 font-semibold bg-indigo-50 dark:bg-indigo-900/30'
                                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/60'
                                )}
                            >
                                {r}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Dark mode toggle */}
                <button
                    onClick={toggleDarkMode}
                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-colors duration-200"
                    aria-label="Toggle dark mode"
                    title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                    {darkMode ? (
                        <Sun className="w-4 h-4 text-amber-400" />
                    ) : (
                        <Moon className="w-4 h-4 text-slate-500" />
                    )}
                </button>

                {/* Avatar */}
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-sm">
                    <span className="text-white text-xs font-bold uppercase">{role[0]}</span>
                </div>
            </div>
        </header>
    );
}
