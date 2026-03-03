'use client';
import { useState } from 'react';
import { useRiskStore } from '@/store/useRiskStore';
import { LoadingSpinner } from './LoadingSpinner';
import { PDFUploader } from './PDFUploader';
import type { InternshipFormData } from '@/types';
import { FileText, PenLine } from 'lucide-react';
import { cn } from '@/lib/utils';

const inputClass =
    'w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:focus:ring-indigo-600 transition';

type InputMode = 'manual' | 'pdf';

export function InternshipForm() {
    const { formData, setFormData, predictRisk, loading } = useRiskStore();
    const [inputMode, setInputMode] = useState<InputMode>('manual');
    const [pdfFilled, setPdfFilled] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => setFormData({ [e.target.name]: e.target.value });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        predictRisk();
    };

    const handlePDFExtracted = (data: Partial<InternshipFormData>) => {
        setFormData(data);
        setPdfFilled(true);
        // Switch to manual view so user can review/correct
        setInputMode('manual');
    };

    return (
        <div className="space-y-4">
            {/* Mode toggle */}
            <div className="flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-1 gap-1">
                <button
                    type="button"
                    onClick={() => setInputMode('manual')}
                    className={cn(
                        'flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all',
                        inputMode === 'manual'
                            ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-sm'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                    )}
                >
                    <PenLine className="w-4 h-4" />
                    Manual Entry
                </button>
                <button
                    type="button"
                    onClick={() => setInputMode('pdf')}
                    className={cn(
                        'flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all',
                        inputMode === 'pdf'
                            ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-sm'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                    )}
                >
                    <FileText className="w-4 h-4" />
                    Upload PDF
                </button>
            </div>

            {/* PDF Upload panel */}
            {inputMode === 'pdf' && (
                <PDFUploader onExtracted={handlePDFExtracted} />
            )}

            {/* Manual form fields */}
            {(inputMode === 'manual') && (
                <form onSubmit={handleSubmit} className="space-y-4">
                    {pdfFilled && (
                        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 px-4 py-2.5">
                            <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                            <p className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                                Fields auto-filled from your PDF. Review and correct any details below.
                            </p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                                Company Name
                            </label>
                            <input
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleChange}
                                placeholder="Acme Corp"
                                required
                                className={inputClass}
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                                Email
                            </label>
                            <input
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="hr@acme.com"
                                required
                                className={inputClass}
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                                Monthly Salary (₹)
                            </label>
                            <input
                                name="salary"
                                type="number"
                                value={formData.salary}
                                onChange={handleChange}
                                placeholder="15000"
                                required
                                className={inputClass}
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                                Duration (months)
                            </label>
                            <input
                                name="duration"
                                type="number"
                                value={formData.duration}
                                onChange={handleChange}
                                placeholder="3"
                                required
                                className={inputClass}
                            />
                        </div>
                        <div className="space-y-1.5 sm:col-span-2">
                            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                                Location
                            </label>
                            <input
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Mumbai, MH"
                                required
                                className={inputClass}
                            />
                        </div>
                        <div className="space-y-1.5 sm:col-span-2">
                            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                                Job Description
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe the internship role, responsibilities…"
                                rows={4}
                                required
                                className={inputClass + ' resize-none'}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
                    >
                        {loading ? (
                            <>
                                <LoadingSpinner size="sm" className="border-white/30 border-t-white" />
                                <span>Analysing…</span>
                            </>
                        ) : (
                            '🔍 Predict Risk'
                        )}
                    </button>
                </form>
            )}

            {/* Quick submit from PDF mode */}
            {inputMode === 'pdf' && pdfFilled && (
                <button
                    onClick={() => predictRisk()}
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
                >
                    {loading ? (
                        <>
                            <LoadingSpinner size="sm" />
                            <span>Analysing…</span>
                        </>
                    ) : (
                        '🔍 Predict Risk from PDF'
                    )}
                </button>
            )}
        </div>
    );
}
