import { Header } from '@/components/layout/Header';

// Mock data for analytics
const weeklyReviews = [12, 25, 18, 32, 28, 15, 22];
const retentionData = { current: 85, previous: 78 };
const streakDays = 7;

// Generate mock heatmap data for 12 weeks
const generateHeatmapData = () => {
    const data = [];
    for (let week = 0; week < 12; week++) {
        for (let day = 0; day < 7; day++) {
            const level = Math.floor(Math.random() * 5); // 0-4 activity levels
            data.push({ week, day, level });
        }
    }
    return data;
};

const heatmapData = generateHeatmapData();

export default function AnalyticsPage() {
    const totalReviews = weeklyReviews.reduce((a, b) => a + b, 0);
    const avgDaily = Math.round(totalReviews / 7);

    return (
        <div>
            <Header
                title="Analytics"
                subtitle="Track your learning progress and retention"
            />

            {/* Top Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="stat-card">
                    <div className="stat-value gradient-text">{streakDays}</div>
                    <div className="stat-label">Day Streak 🔥</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value text-success-500">{retentionData.current}%</div>
                    <div className="stat-label">Retention Rate</div>
                    <div className="text-xs text-success-500 mt-1">
                        ↑ {retentionData.current - retentionData.previous}% from last week
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{totalReviews}</div>
                    <div className="stat-label">Weekly Reviews</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value text-primary-500">{avgDaily}</div>
                    <div className="stat-label">Avg Cards/Day</div>
                </div>
            </div>

            {/* Activity Heatmap */}
            <div className="card p-6 mb-8">
                <h2 className="text-lg font-bold mb-4">Activity Overview</h2>
                <div className="flex gap-1 items-start">
                    {/* Days labels */}
                    <div className="flex flex-col gap-1 text-xs text-muted pr-2">
                        <span className="h-3">Mon</span>
                        <span className="h-3">Tue</span>
                        <span className="h-3">Wed</span>
                        <span className="h-3">Thu</span>
                        <span className="h-3">Fri</span>
                        <span className="h-3">Sat</span>
                        <span className="h-3">Sun</span>
                    </div>

                    {/* Heatmap grid */}
                    <div className="flex gap-1 overflow-x-auto pb-2">
                        {Array.from({ length: 12 }, (_, week) => (
                            <div key={week} className="flex flex-col gap-1">
                                {Array.from({ length: 7 }, (_, day) => {
                                    const cell = heatmapData.find(c => c.week === week && c.day === day);
                                    const level = cell?.level || 0;
                                    return (
                                        <div
                                            key={day}
                                            className={`w-3 h-3 rounded-sm heatmap-cell ${level > 0 ? `level-${level}` : ''}`}
                                            title={`${level} reviews`}
                                        />
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Legend */}
                <div className="flex items-center gap-2 mt-4 text-xs text-muted">
                    <span>Less</span>
                    <div className="flex gap-1">
                        <div className="w-3 h-3 rounded-sm heatmap-cell" />
                        <div className="w-3 h-3 rounded-sm heatmap-cell level-1" />
                        <div className="w-3 h-3 rounded-sm heatmap-cell level-2" />
                        <div className="w-3 h-3 rounded-sm heatmap-cell level-3" />
                        <div className="w-3 h-3 rounded-sm heatmap-cell level-4" />
                    </div>
                    <span>More</span>
                </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid md:grid-cols-2 gap-6">
                {/* Weekly Reviews Chart (Simple Bar) */}
                <div className="card p-6">
                    <h2 className="text-lg font-bold mb-4">Weekly Reviews</h2>
                    <div className="flex items-end gap-2 h-40">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                            const height = (weeklyReviews[i] / Math.max(...weeklyReviews)) * 100;
                            return (
                                <div key={day} className="flex-1 flex flex-col items-center gap-2">
                                    <div className="w-full relative flex-1 flex items-end">
                                        <div
                                            className="w-full bg-primary-500 rounded-t transition-all hover:bg-primary-400"
                                            style={{ height: `${height}%` }}
                                        />
                                    </div>
                                    <span className="text-xs text-muted">{day}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Track Progress */}
                <div className="card p-6">
                    <h2 className="text-lg font-bold mb-4">Track Progress</h2>
                    <div className="space-y-4">
                        {[
                            { name: 'Basics to Quant', progress: 42, color: '#8b5cf6' },
                            { name: 'Investment Banking', progress: 15, color: '#06b6d4' },
                            { name: 'Consulting', progress: 0, color: '#f97316' },
                        ].map((track) => (
                            <div key={track.name}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span>{track.name}</span>
                                    <span className="font-medium">{track.progress}%</span>
                                </div>
                                <div className="progress-bar h-2">
                                    <div
                                        className="progress-bar-fill"
                                        style={{ width: `${track.progress}%`, background: track.color }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Deck Performance */}
            <div className="card p-6 mt-6">
                <h2 className="text-lg font-bold mb-4">Deck Performance</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-muted border-b border-subtle">
                                <th className="pb-3 font-medium">Deck</th>
                                <th className="pb-3 font-medium">Total Cards</th>
                                <th className="pb-3 font-medium">Mastered</th>
                                <th className="pb-3 font-medium">Retention</th>
                                <th className="pb-3 font-medium">Due Today</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-subtle">
                            {[
                                { name: 'General Finance', total: 156, mastered: 89, retention: 87, due: 12 },
                                { name: 'Accounting', total: 124, mastered: 67, retention: 82, due: 8 },
                                { name: 'Derivatives', total: 98, mastered: 23, retention: 75, due: 4 },
                                { name: 'Valuation', total: 87, mastered: 12, retention: 68, due: 0 },
                                { name: 'Probability & Stats', total: 112, mastered: 45, retention: 84, due: 6 },
                            ].map((deck) => (
                                <tr key={deck.name}>
                                    <td className="py-3 font-medium">{deck.name}</td>
                                    <td className="py-3">{deck.total}</td>
                                    <td className="py-3">{deck.mastered}</td>
                                    <td className="py-3">
                                        <span className={deck.retention >= 80 ? 'text-success-500' : deck.retention >= 70 ? 'text-warning-500' : 'text-error-500'}>
                                            {deck.retention}%
                                        </span>
                                    </td>
                                    <td className="py-3">
                                        {deck.due > 0 ? (
                                            <span className="text-primary-500 font-medium">{deck.due}</span>
                                        ) : (
                                            <span className="text-muted">—</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
