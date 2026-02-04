import { Header } from '@/components/layout/Header';
import { getReviewStats, getDailyActivityHeatmap, getWeeklyReviews } from '@/lib/db/analytics';

// Heatmap intensity levels
function getIntensityClass(count: number): string {
    if (count === 0) return 'bg-gray-100';
    if (count < 5) return 'bg-primary-200';
    if (count < 15) return 'bg-primary-400';
    if (count < 25) return 'bg-primary-500';
    return 'bg-primary-600';
}

export default async function AnalyticsPage() {
    // Fetch real analytics data
    const [stats, heatmapData, weeklyReviews] = await Promise.all([
        getReviewStats(),
        getDailyActivityHeatmap(),
        getWeeklyReviews(),
    ]);

    const { retentionRate, streakDays } = stats;
    const maxWeeklyCount = Math.max(...weeklyReviews.map(d => d.count), 1);

    return (
        <div>
            <Header
                title="Analytics"
                subtitle="Track your learning progress and retention"
            />

            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="stat-card">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl">🎯</span>
                    </div>
                    <div className="stat-value text-success-500">{retentionRate}%</div>
                    <div className="stat-label">Retention Rate</div>
                    <p className="text-xs text-muted mt-1">
                        Up from last week
                    </p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl">🔥</span>
                    </div>
                    <div className="stat-value text-accent-500">{streakDays}</div>
                    <div className="stat-label">Day Streak</div>
                    <p className="text-xs text-muted mt-1">
                        Keep it going!
                    </p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl">📚</span>
                    </div>
                    <div className="stat-value text-primary-500">
                        {weeklyReviews.reduce((sum, d) => sum + d.count, 0)}
                    </div>
                    <div className="stat-label">Reviews This Week</div>
                    <p className="text-xs text-muted mt-1">
                        Avg {Math.round(weeklyReviews.reduce((sum, d) => sum + d.count, 0) / 7)} per day
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Heatmap */}
                <div className="card p-6">
                    <h2 className="text-lg font-bold mb-4">Activity Heatmap</h2>
                    <div className="overflow-x-auto">
                        <div className="grid grid-cols-12 gap-1" style={{ minWidth: '300px' }}>
                            {/* Show 12 weeks of data in a grid */}
                            {heatmapData.map((day, i) => (
                                <div
                                    key={i}
                                    className={`w-4 h-4 rounded-sm ${getIntensityClass(day.cardsReviewed)} transition-transform hover:scale-125`}
                                    title={`${day.date}: ${day.cardsReviewed} cards reviewed`}
                                />
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center gap-2 mt-4 text-xs text-muted">
                        <span>Less</span>
                        <div className="w-3 h-3 rounded-sm bg-gray-100" />
                        <div className="w-3 h-3 rounded-sm bg-primary-200" />
                        <div className="w-3 h-3 rounded-sm bg-primary-400" />
                        <div className="w-3 h-3 rounded-sm bg-primary-500" />
                        <div className="w-3 h-3 rounded-sm bg-primary-600" />
                        <span>More</span>
                    </div>
                </div>

                {/* Weekly Chart */}
                <div className="card p-6">
                    <h2 className="text-lg font-bold mb-4">This Week</h2>
                    <div className="flex items-end gap-2 h-32">
                        {weeklyReviews.map((day, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-1">
                                <div
                                    className="w-full bg-primary-500 rounded-t-sm transition-all hover:bg-primary-600"
                                    style={{
                                        height: `${(day.count / maxWeeklyCount) * 100}%`,
                                        minHeight: day.count > 0 ? '4px' : '0'
                                    }}
                                />
                                <span className="text-xs text-muted">{day.day}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Retention Trend */}
                <div className="card p-6">
                    <h2 className="text-lg font-bold mb-4">Retention by Deck</h2>
                    <div className="space-y-4">
                        {[
                            { name: 'General Finance', retention: 89, color: '#0c85ff' },
                            { name: 'Derivatives', retention: 76, color: '#8b5cf6' },
                            { name: 'Accounting', retention: 92, color: '#22c55e' },
                            { name: 'Probability', retention: 71, color: '#06b6d4' },
                        ].map((deck) => (
                            <div key={deck.name}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span>{deck.name}</span>
                                    <span className="font-medium">{deck.retention}%</span>
                                </div>
                                <div className="progress-bar h-2">
                                    <div
                                        className="progress-bar-fill"
                                        style={{ width: `${deck.retention}%`, background: deck.color }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Study Tips */}
                <div className="card p-6">
                    <h2 className="text-lg font-bold mb-4">Study Insights</h2>
                    <div className="space-y-4">
                        <div className="flex gap-3">
                            <div className="w-10 h-10 rounded-full bg-success-100 flex items-center justify-center text-success-600">
                                ✓
                            </div>
                            <div>
                                <p className="font-medium">Great consistency!</p>
                                <p className="text-sm text-muted">
                                    You&apos;ve studied {streakDays} days in a row. Keep it up!
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                                💡
                            </div>
                            <div>
                                <p className="font-medium">Focus on Derivatives</p>
                                <p className="text-sm text-muted">
                                    Your retention is lowest here. Consider reviewing more frequently.
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <div className="w-10 h-10 rounded-full bg-accent-100 flex items-center justify-center text-accent-600">
                                🎯
                            </div>
                            <div>
                                <p className="font-medium">Optimal time</p>
                                <p className="text-sm text-muted">
                                    You perform best studying in the morning. Try to maintain this habit!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
