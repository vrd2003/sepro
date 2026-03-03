'use client';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import { useSimulationStore } from '@/store/useSimulationStore';
import { useSystemStore } from '@/store/useSystemStore';

export function MetricsChart() {
    const { metrics } = useSimulationStore();
    const darkMode = useSystemStore((s) => s.darkMode);

    const gridColor = darkMode ? 'rgba(148,163,184,0.12)' : 'rgba(148,163,184,0.25)';
    const tickColor = darkMode ? '#64748b' : '#94a3b8';
    const tooltipBg = darkMode ? 'rgba(15,23,42,0.97)' : 'rgba(255,255,255,0.97)';
    const tooltipBorder = darkMode ? '#1e2d45' : '#e2e8f0';
    const tooltipText = darkMode ? '#e2e8f0' : '#0f172a';
    const legendColor = darkMode ? '#94a3b8' : '#64748b';

    if (!metrics || metrics.timeline.length === 0) {
        return (
            <div className="h-48 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm">
                No timeline data yet
            </div>
        );
    }

    return (
        <ResponsiveContainer width="100%" height={240}>
            <LineChart data={metrics.timeline} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis
                    dataKey="epoch"
                    tick={{ fontSize: 11, fill: tickColor }}
                    tickLine={false}
                    axisLine={false}
                    label={{
                        value: 'Epoch',
                        position: 'insideBottom',
                        offset: -2,
                        fontSize: 11,
                        fill: tickColor,
                    }}
                />
                <YAxis
                    tick={{ fontSize: 11, fill: tickColor }}
                    tickLine={false}
                    axisLine={false}
                />
                <Tooltip
                    contentStyle={{
                        background: tooltipBg,
                        border: `1px solid ${tooltipBorder}`,
                        borderRadius: '12px',
                        fontSize: 12,
                        color: tooltipText,
                    }}
                />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8, color: legendColor }} />
                <Line
                    type="monotone"
                    dataKey="accuracy"
                    name="Accuracy %"
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: '#6366f1' }}
                    activeDot={{ r: 5 }}
                />
                <Line
                    type="monotone"
                    dataKey="falsePositive"
                    name="False Positive %"
                    stroke="#f43f5e"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ r: 3, fill: '#f43f5e' }}
                />
            </LineChart>
        </ResponsiveContainer>
    );
}
