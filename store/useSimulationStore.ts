'use client';
import { create } from 'zustand';
import type { SimulationStore } from '@/types';
import { generateFraudScenariosApi, fetchSimulationMetricsApi } from '@/lib/api';

export const useSimulationStore = create<SimulationStore>((set) => ({
    scenarios: [],
    metrics: null,
    loading: false,
    error: null,

    generateScenarios: async () => {
        set({ loading: true, error: null });
        try {
            const scenarios = await generateFraudScenariosApi();
            set({ scenarios, loading: false });
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Failed to generate scenarios';
            set({ error: message, loading: false });
        }
    },

    fetchMetrics: async () => {
        try {
            const metrics = await fetchSimulationMetricsApi();
            set({ metrics });
        } catch {
            // silent – metrics are supplementary
        }
    },
}));
