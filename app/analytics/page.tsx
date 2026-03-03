'use client';
import { useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card, StatCard } from '@/components/Card';
import { useSystemStore } from '@/store/useSystemStore';
import { PageLoader } from '@/components/LoadingSpinner';
import {
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import { Users, ShieldAlert } from 'lucide-react';

const PIE_COLORS = ['#10b981', '#f59e0b', '#ef4444'];

export default function AnalyticsPage() {
    const { fetchAnalytics, analyticsSummary, analyticsLoading, darkMode } =
        useSystemStore();

    useEffect(() => {
        fetchAnalytics();
    }, [fetchAnalytics]);

    // Dynamic chart colors based on theme
    const gridColor = darkMode ? 'rgba(148,163,184,0.12)' : 'rgba(148,163,184,0.25)';
    const tickColor = darkMode ? '#64748b' : '#94a3b8';
    const tooltipStyle = {
        background: darkMode ? 'rgba(15,23,42,0.97)' : 'rgba(255,255,255,0.97)',
        border: `1px solid ${darkMode ? '#1e2d45' : '#e2e8f0'}`,
        borderRadius: '12px',
        fontSize: 12,
        color: darkMode ? '#e2e8f0' : '#0f172a',
    };
    const legendStyle = { fontSize: 12, color: darkMode ? '#94a3b8' : '#64748b' };

    if (analyticsLoading && !analyticsSummary) {
        return (
            <main className="flex-1 flex flex-col bg-slate-100 dark:bg-[#0b1120] transition-colors duration-200">
                <Navbar title="Analytics Dashboard" />
                <PageLoader />
            </main>
        );
    }

    const d = analyticsSummary;

    return (
        <main className="flex-1 flex flex-col bg-slate-100 dark:bg-[#0b1120] transition-colors duration-200">
            <Navbar
                title="Analytics Dashboard"
                subtitle="Platform-wide fraud detection metrics and trends"
            />
            <div className="p-6 space-y-6 flex-1">
                {/* KPI cards */}
                {d && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadein">
                        <StatCard
                            label="Total Internships Processed"
                            value={d.totalProcessed.toLocaleString()}
                            sub="All-time submissions"
                            icon={<Users />}
                            colorClass="text-indigo-600 dark:text-indigo-400"
                        />
                        <StatCard
                            label="Fraud Cases Detected"
                            value={d.fraudDetected.toLocaleString()}
                            sub={`${((d.fraudDetected / d.totalProcessed) * 100).toFixed(1)}% detection rate`}
                            icon={<ShieldAlert />}
                            colorClass="text-red-500 dark:text-red-400"
                        />
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Pie chart */}
                    {d && (
                        <Card title="Risk Distribution" subtitle="Breakdown by risk level">
                            <ResponsiveContainer width="100%" height={240}>
                                <PieChart>
                                    <Pie
                                        data={d.riskDistribution}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={4}
                                        dataKey="value"
                                        nameKey="name"
                                        label={({ name, percent }: { name?: string; percent?: number }) =>
                                            `${name ?? ''} ${((percent ?? 0) * 100).toFixed(0)}%`
                                        }
                                        labelLine={false}
                                    >
                                        {d.riskDistribution.map((_, index) => (
                                            <Cell
                                                key={index}
                                                fill={PIE_COLORS[index % PIE_COLORS.length]}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={tooltipStyle} />
                                    <Legend wrapperStyle={legendStyle} />
                                </PieChart>
                            </ResponsiveContainer>
                        </Card>
                    )}

                    {/* Line chart – Detection trends */}
                    {d && (
                        <Card title="Detection Trends" subtitle="Monthly detected vs. missed cases">
                            <ResponsiveContainer width="100%" height={240}>
                                <LineChart data={d.detectionTrend} margin={{ left: -20, right: 10 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                                    <XAxis
                                        dataKey="month"
                                        tick={{ fontSize: 11, fill: tickColor }}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <YAxis
                                        tick={{ fontSize: 11, fill: tickColor }}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <Tooltip contentStyle={tooltipStyle} />
                                    <Legend wrapperStyle={legendStyle} />
                                    <Line
                                        type="monotone"
                                        dataKey="detected"
                                        name="Detected"
                                        stroke="#6366f1"
                                        strokeWidth={2.5}
                                        dot={{ r: 3 }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="missed"
                                        name="Missed"
                                        stroke="#f43f5e"
                                        strokeWidth={2}
                                        strokeDasharray="5 5"
                                        dot={{ r: 3 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </Card>
                    )}
                </div>

                {/* Area chart – Model accuracy */}
                {d && (
                    <Card
                        title="Model Accuracy Over Time"
                        subtitle="Accuracy improvements across training epochs"
                    >
                        <ResponsiveContainer width="100%" height={220}>
                            <AreaChart data={d.modelAccuracy} margin={{ left: -20, right: 10 }}>
                                <defs>
                                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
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
                                    domain={[75, 100]}
                                />
                                <Tooltip contentStyle={tooltipStyle} />
                                <Area
                                    type="monotone"
                                    dataKey="accuracy"
                                    name="Accuracy %"
                                    stroke="#6366f1"
                                    strokeWidth={2.5}
                                    fill="url(#areaGrad)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </Card>
                )}
            </div>
        </main>
    );
}
