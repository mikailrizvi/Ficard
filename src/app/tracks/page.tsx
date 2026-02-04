import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { getTracksWithProgress } from '@/lib/db/tracks';

export default async function TracksPage() {
    const tracks = await getTracksWithProgress();

    return (
        <div>
            <Header
                title="Career Tracks"
                subtitle="Choose your path to break into finance"
            />

            <div className="grid gap-6">
                {tracks.map((track) => {
                    const icons: Record<string, string> = {
                        'quant': '📊',
                        'ib': '💼',
                        'consulting': '🎯',
                    };

                    return (
                        <Link
                            key={track.id}
                            href={`/tracks/${track.slug}`}
                            className={`card card-interactive track-card p-6`}
                            style={{ '--track-color': track.color || '#8b5cf6' } as React.CSSProperties}
                        >
                            <div className="flex items-start gap-6">
                                {/* Icon */}
                                <div
                                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                                    style={{ backgroundColor: `${track.color || '#8b5cf6'}20` }}
                                >
                                    {icons[track.slug] || '📚'}
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h2 className="text-xl font-bold">{track.title}</h2>
                                        <span
                                            className="text-xs font-medium px-2 py-1 rounded-full capitalize"
                                            style={{
                                                backgroundColor: `${track.color || '#8b5cf6'}20`,
                                                color: track.color || '#8b5cf6'
                                            }}
                                        >
                                            {track.difficulty}
                                        </span>
                                    </div>
                                    <p className="text-muted mb-4">{track.description}</p>

                                    {/* Progress */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex-1 max-w-xs">
                                            <div className="progress-bar h-2">
                                                <div
                                                    className="progress-bar-fill"
                                                    style={{ width: `${track.progressPercent}%`, background: track.color || '#8b5cf6' }}
                                                />
                                            </div>
                                        </div>
                                        <span className="text-sm font-medium">{track.progressPercent}% complete</span>
                                        <span className="text-sm text-muted">
                                            {track.completedBlocks}/{track.totalBlocks} blocks
                                        </span>
                                        {track.estimated_hours && (
                                            <span className="text-sm text-muted">
                                                ~{track.estimated_hours}h
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Arrow */}
                                <div className="text-muted">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    );
                })}

                {tracks.length === 0 && (
                    <div className="card p-8 text-center text-muted">
                        <p>No tracks available. Run the seed.sql file in Supabase to add content.</p>
                    </div>
                )}
            </div>

            {/* Coming Soon */}
            <div className="mt-8 card card-glass p-6 text-center">
                <h3 className="text-lg font-semibold mb-2">More tracks coming soon!</h3>
                <p className="text-muted">
                    Private Equity, Venture Capital, Asset Management, and more...
                </p>
            </div>
        </div>
    );
}
