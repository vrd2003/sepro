'use client';
import { create } from 'zustand';
import type { RiskStore, InternshipFormData } from '@/types';
import { predictRiskApi } from '@/lib/api';

const defaultForm: InternshipFormData = {
    companyName: '',
    email: '',
    salary: '',
    description: '',
    duration: '',
    location: '',
};

export const useRiskStore = create<RiskStore>((set, get) => ({
    formData: defaultForm,
    riskResult: null,
    loading: false,
    error: null,

    setFormData: (data) =>
        set((state) => ({ formData: { ...state.formData, ...data } })),

    predictRisk: async () => {
        set({ loading: true, error: null, riskResult: null });
        try {
            const result = await predictRiskApi(get().formData);
            set({ riskResult: result, loading: false });
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Failed to predict risk';
            set({ error: message, loading: false });
        }
    },

    clearResult: () => set({ riskResult: null, error: null }),
}));
