import Link from 'next/link';
import { Header } from '@/components/layout/Header';

// Mock data for demonstration
const stats = [
    { label: 'Cards Due', value: '24', icon: '📚', color: 'var(--primary-500)' },
    { label: 'Streak', value: '7', suffix: 'days', icon: '🔥', color: 'var(--accent-500)' },
    { label: 'Retention', value: '85', suffix: '%', icon: '🎯', color: 'var(--success-500)' },
    { label: 'Track Progress', value: '42', suffix: '%', icon: '📈', color: 'var(--track-quant)' },
];

const tracks = [
    { id: 'quant', title: 'Basics to Quant', progress: 42, color: '#8b5cf6', blocks: 12 },
    { id: 'ib', title: 'Investment Banking', progress: 15, color: '#06b6d4', blocks: 10 },
    { id: 'consulting', title: 'Consulting', progress: 0, color: '#f97316', blocks: 8 },
];

const recentActivity = [
    { type: 'review', text: 'Reviewed 15 Derivatives flashcards', time: '2 hours ago' },
    { type: 'lesson', text: 'Completed "Probability Foundations"', time: '5 hours ago' },
    { type: 'achievement', text: 'Earned 7-day streak badge!', time: '1 day ago' },
];

export default function DashboardPage() {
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
                {stats.map((stat) => (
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
                                href={`/tracks/${track.id}`}
                                className="card card-interactive p-4 block"
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold"
                                        style={{ backgroundColor: track.color }}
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
                                                        style={{ width: `${track.progress}%`, background: track.color }}
                                                    />
                                                </div>
                                            </div>
                                            <span className="text-sm text-muted">{track.progress}%</span>
                                        </div>
                                    </div>
                                    <span className="text-sm text-muted">{track.blocks} blocks</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Recent Activity */}
                <div>
                    <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
                    <div className="card p-4">
                        <div className="space-y-4">
                            {recentActivity.map((activity, i) => (
                                <div key={i} className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm">
                                        {activity.type === 'review' && '📖'}
                                        {activity.type === 'lesson' && '✅'}
                                        {activity.type === 'achievement' && '🏆'}
                                    </div>
                                    <div>
                                        <p className="text-sm">{activity.text}</p>
                                        <p className="text-xs text-muted">{activity.time}</p>
                                    </div>
                                </div>
                            ))}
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
