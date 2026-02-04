import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { getTracksWithProgress } from '@/lib/db/tracks';
import { getReviewStats, getRecentActivity } from '@/lib/db/analytics';
import { getDecksWithStats } from '@/lib/db/decks';

export default async function DashboardPage() {
    // Fetch real data from Supabase
    // Note: userId is undefined until auth is implemented
    const [tracks, stats, activity, decks] = await Promise.all([
        getTracksWithProgress(),
        getReviewStats(),
        getRecentActivity(),
        getDecksWithStats(),
    ]);

    // Calculate total due cards across all decks
    const totalDueCards = decks.reduce((sum, d) => sum + d.dueCards, 0);

    const statsData = [
        { label: 'Cards Due', value: String(totalDueCards), icon: '📚', color: 'var(--primary-500)' },
        { label: 'Streak', value: String(stats.streakDays), suffix: 'days', icon: '🔥', color: 'var(--accent-500)' },
        { label: 'Retention', value: String(stats.retentionRate), suffix: '%', icon: '🎯', color: 'var(--success-500)' },
        { label: 'Track Progress', value: tracks.length > 0 ? String(tracks[0].progressPercent) : '0', suffix: '%', icon: '📈', color: 'var(--track-quant)' },
    ];

    return (
        <div>
            <Header
                title="Welcome back!"
                subtitle="Ready to accelerate your finance career?"
                action={
                    <Link href="/cards/study" className="btn btn-primary">
                        Start Study Session
                    </Link>
                }
            />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {statsData.map((stat) => (
                    <div key={stat.label} className="stat-card">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-2xl">{stat.icon}</span>
                            <div
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: stat.color }}
                            />
                        </div>
                        <div className="stat-value" style={{ color: stat.color }}>
                            {stat.value}
                            {stat.suffix && <span className="text-lg ml-1">{stat.suffix}</span>}
                        </div>
                        <div className="stat-label">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Career Tracks */}
                <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold">Your Career Tracks</h2>
                        <Link href="/tracks" className="btn btn-ghost btn-sm">
                            View all →
                        </Link>
                    </div>
                    <div className="space-y-4 stagger-animation">
                        {tracks.map((track) => (
                            <Link
                                key={track.id}
                                href={`/tracks/${track.slug}`}
                                className="card card-interactive p-4 block"
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold"
                                        style={{ backgroundColor: track.color || '#8b5cf6' }}
                                    >
                                        {track.title.charAt(0)}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold mb-1">{track.title}</h3>
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1">
                                                <div className="progress-bar h-2">
                                                    <div
                                                        className="progress-bar-fill"
                                                        style={{ width: `${track.progressPercent}%`, background: track.color || '#8b5cf6' }}
                                                    />
                                                </div>
                                            </div>
                                            <span className="text-sm text-muted">{track.progressPercent}%</span>
                                        </div>
                                    </div>
                                    <span className="text-sm text-muted">{track.totalBlocks} blocks</span>
                                </div>
                            </Link>
                        ))}
                        {tracks.length === 0 && (
                            <div className="card p-8 text-center text-muted">
                                <p>No tracks available. Run the seed.sql file in Supabase to add content.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Recent Activity */}
                <div>
                    <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
                    <div className="card p-4">
                        <div className="space-y-4">
                            {activity.map((act, i) => (
                                <div key={i} className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm">
                                        {act.type === 'review' && '📖'}
                                        {act.type === 'lesson' && '✅'}
                                        {act.type === 'achievement' && '🏆'}
                                    </div>
                                    <div>
                                        <p className="text-sm">{act.text}</p>
                                        <p className="text-xs text-muted">{act.time}</p>
                                    </div>
                                </div>
                            ))}
                            {activity.length === 0 && (
                                <p className="text-sm text-muted text-center py-4">
                                    No activity yet. Start studying!
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="mt-6">
                        <h3 className="font-semibold mb-3">Quick Actions</h3>
                        <div className="space-y-2">
                            <Link href="/cards" className="btn btn-secondary w-full justify-start">
                                <span>📚</span> Browse Flashcards
                            </Link>
                            <Link href="/analytics" className="btn btn-secondary w-full justify-start">
                                <span>📊</span> View Analytics
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
