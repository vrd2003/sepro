'use client';
import { create } from 'zustand';
import type { SystemStore, UserRole } from '@/types';
import {
    fetchSelfHealingLogsApi,
    retrainModelApi,
    fetchRTMApi,
    fetchAnalyticsApi,
} from '@/lib/api';
import toast from 'react-hot-toast';

const LS_KEY = 'fraudguard-dark';

function applyDark(dark: boolean) {
    if (typeof document === 'undefined') return;
    if (dark) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
    try { localStorage.setItem(LS_KEY, String(dark)); } catch { }
}

// Read initial value from localStorage (set by the anti-FOUT inline script)
function getInitialDark(): boolean {
    if (typeof localStorage === 'undefined') return false;
    try { return localStorage.getItem(LS_KEY) === 'true'; } catch { return false; }
}

export const useSystemStore = create<SystemStore>((set) => ({
    darkMode: getInitialDark(),
    role: 'admin',
    selfHealingLogs: [],
    modelInfo: null,
    rtmRows: [],
    analyticsSummary: null,
    retraining: false,
    logsLoading: false,
    rtmLoading: false,
    analyticsLoading: false,

    toggleDarkMode: () =>
        set((state) => {
            const next = !state.darkMode;
            applyDark(next);
            return { darkMode: next };
        }),

    setRole: (role: UserRole) => set({ role }),

    fetchSelfHealingLogs: async () => {
        set({ logsLoading: true });
        try {
            const { logs, modelInfo } = await fetchSelfHealingLogsApi();
            set({ selfHealingLogs: logs, modelInfo, logsLoading: false });
        } catch {
            set({ logsLoading: false });
            toast.error('Failed to load self-healing logs');
        }
    },

    retrainModel: async () => {
        set({ retraining: true });
        try {
            const modelInfo = await retrainModelApi();
            set({ modelInfo, retraining: false });
            toast.success('Model retrained successfully!');
        } catch {
            set({ retraining: false });
            toast.error('Retrain failed. Please try again.');
        }
    },

    fetchRTM: async () => {
        set({ rtmLoading: true });
        try {
            const rows = await fetchRTMApi();
            set({ rtmRows: rows, rtmLoading: false });
        } catch {
            set({ rtmLoading: false });
            toast.error('Failed to load traceability matrix');
        }
    },

    fetchAnalytics: async () => {
        set({ analyticsLoading: true });
        try {
            const summary = await fetchAnalyticsApi();
            set({ analyticsSummary: summary, analyticsLoading: false });
        } catch {
            set({ analyticsLoading: false });
            toast.error('Failed to load analytics');
        }
    },
}));
