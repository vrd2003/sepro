'use client';
import { useState, useMemo } from 'react';
import { useSystemStore } from '@/store/useSystemStore';
import { Badge, statusBadgeVariant } from './Badge';
import { SkeletonRow } from './LoadingSpinner';
import { Search, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import type { RTMRow } from '@/types';

const PAGE_SIZE = 7;

function exportCSV(rows: RTMRow[]) {
    const header = ['Requirement ID', 'Risk Rule', 'Test Case', 'Status', 'Coverage %'];
    const lines = [
        header.join(','),
        ...rows.map((r) =>
            [r.requirementId, `"${r.riskRule}"`, `"${r.testCase}"`, r.status, r.coverage].join(',')
        ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'traceability_matrix.csv';
    a.click();
    URL.revokeObjectURL(url);
}

export function RTMTable() {
    const { rtmRows, rtmLoading } = useSystemStore();
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);

    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        return rtmRows.filter(
            (r) =>
                r.requirementId.toLowerCase().includes(q) ||
                r.riskRule.toLowerCase().includes(q) ||
                r.testCase.toLowerCase().includes(q) ||
                r.status.toLowerCase().includes(q)
        );
    }, [rtmRows, search]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const handleSearch = (v: string) => {
        setSearch(v);
        setPage(1);
    };

    return (
        <div className="space-y-4">
            {/* Toolbar */}
            <div className="flex items-center gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search requirements, rules, test cases…"
                        value={search}
                        onChange={(e) => handleSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                </div>
                <button
                    onClick={() => exportCSV(filtered)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-all shadow-sm"
                >
                    <Download className="w-4 h-4" />
                    Export CSV
                </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-slate-50 dark:bg-slate-900/50 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            <th className="text-left px-4 py-3 font-semibold">Req. ID</th>
                            <th className="text-left px-4 py-3 font-semibold">Risk Rule</th>
                            <th className="text-left px-4 py-3 font-semibold">Test Case</th>
                            <th className="text-left px-4 py-3 font-semibold">Status</th>
                            <th className="text-left px-4 py-3 font-semibold">Coverage</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {rtmLoading ? (
                            Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} cols={5} />)
                        ) : pageData.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-4 py-10 text-center text-slate-400">
                                    No results found
                                </td>
                            </tr>
                        ) : (
                            pageData.map((row) => (
                                <tr
                                    key={row.requirementId}
                                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                                >
                                    <td className="px-4 py-3 font-mono text-indigo-600 dark:text-indigo-400 text-xs">
                                        {row.requirementId}
                                    </td>
                                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300 max-w-xs">
                                        {row.riskRule}
                                    </td>
                                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400 text-xs max-w-xs">
                                        {row.testCase}
                                    </td>
                                    <td className="px-4 py-3">
                                        <Badge variant={statusBadgeVariant(row.status)}>{row.status}</Badge>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-2">
                                            <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-700 w-20">
                                                <div
                                                    className={`h-1.5 rounded-full ${row.coverage >= 80 ? 'bg-emerald-500' : row.coverage >= 60 ? 'bg-amber-500' : 'bg-red-500'}`}
                                                    style={{ width: `${row.coverage}%` }}
                                                />
                                            </div>
                                            <span className="text-xs text-slate-500 dark:text-slate-400">
                                                {row.coverage}%
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>
                    {filtered.length} result{filtered.length !== 1 ? 's' : ''} · Page {page} of {totalPages}
                </span>
                <div className="flex gap-1">
                    <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                        <button
                            key={p}
                            onClick={() => setPage(p)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${p === page
                                    ? 'bg-indigo-600 text-white'
                                    : 'hover:bg-slate-100 dark:hover:bg-slate-700'
                                }`}
                        >
                            {p}
                        </button>
                    ))}
                    <button
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        disabled={page === totalPages}
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
