'use client';
import { useRef, useState, useCallback } from 'react';
import { Upload, FileText, X, CheckCircle2, Loader2 } from 'lucide-react';
import { extractTextFromPDF, parseOfferLetter } from '@/lib/pdfParser';
import type { InternshipFormData } from '@/types';
import { cn } from '@/lib/utils';

interface PDFUploaderProps {
    onExtracted: (data: Partial<InternshipFormData>) => void;
}

type UploadState = 'idle' | 'parsing' | 'done' | 'error';

export function PDFUploader({ onExtracted }: PDFUploaderProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [state, setState] = useState<UploadState>('idle');
    const [fileName, setFileName] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [isDragging, setIsDragging] = useState(false);

    const processFile = useCallback(
        async (file: File) => {
            if (file.type !== 'application/pdf') {
                setState('error');
                setErrorMsg('Please upload a valid PDF file.');
                return;
            }
            if (file.size > 10 * 1024 * 1024) {
                setState('error');
                setErrorMsg('File is too large. Maximum 10 MB.');
                return;
            }
            setFileName(file.name);
            setState('parsing');
            setErrorMsg('');
            try {
                const text = await extractTextFromPDF(file);
                const parsed = parseOfferLetter(text);
                onExtracted(parsed);
                setState('done');
            } catch (err) {
                console.error('PDF parse error', err);
                setState('error');
                setErrorMsg('Could not read the PDF. Try a text-based (non-scanned) PDF.');
            }
        },
        [onExtracted]
    );

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) processFile(file);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) processFile(file);
    };

    const reset = () => {
        setState('idle');
        setFileName('');
        setErrorMsg('');
        if (inputRef.current) inputRef.current.value = '';
    };

    return (
        <div className="space-y-3">
            {/* Drop zone */}
            <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => state === 'idle' && inputRef.current?.click()}
                className={cn(
                    'relative flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed transition-all duration-200 py-8 px-4',
                    state === 'idle' && !isDragging &&
                    'border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-600 cursor-pointer hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10',
                    isDragging &&
                    'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 scale-[1.01]',
                    state === 'parsing' &&
                    'border-indigo-400 dark:border-indigo-600 bg-indigo-50/50 dark:bg-indigo-900/10 cursor-not-allowed',
                    state === 'done' &&
                    'border-emerald-400 dark:border-emerald-600 bg-emerald-50 dark:bg-emerald-900/10 cursor-default',
                    state === 'error' &&
                    'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/10 cursor-pointer'
                )}
            >
                <input
                    ref={inputRef}
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={handleFileChange}
                />

                {state === 'idle' && (
                    <>
                        <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center">
                            <Upload className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div className="text-center">
                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                                Drop your offer letter PDF here
                            </p>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                                or <span className="text-indigo-500 underline underline-offset-2">browse</span> · Max 10 MB
                            </p>
                        </div>
                    </>
                )}

                {state === 'parsing' && (
                    <>
                        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                        <div className="text-center">
                            <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                                Extracting details…
                            </p>
                            <p className="text-xs text-slate-400 mt-1 truncate max-w-xs">{fileName}</p>
                        </div>
                    </>
                )}

                {state === 'done' && (
                    <>
                        <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                        <div className="text-center">
                            <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                                Fields auto-filled!
                            </p>
                            <p className="text-xs text-slate-400 mt-1 truncate max-w-xs">{fileName}</p>
                        </div>
                        <button
                            onClick={(e) => { e.stopPropagation(); reset(); }}
                            className="absolute top-3 right-3 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition"
                        >
                            <X className="w-3.5 h-3.5 text-slate-500" />
                        </button>
                    </>
                )}

                {state === 'error' && (
                    <>
                        <div className="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-900/40 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-red-500" />
                        </div>
                        <div className="text-center">
                            <p className="text-sm font-semibold text-red-600 dark:text-red-400">
                                {errorMsg}
                            </p>
                            <p className="text-xs text-slate-400 mt-1">Click to try another file</p>
                        </div>
                    </>
                )}
            </div>

            {state === 'done' && (
                <p className="text-xs text-slate-400 dark:text-slate-500 text-center">
                    ✏️ Review the fields below and correct anything that looks off before submitting.
                </p>
            )}
        </div>
    );
}
