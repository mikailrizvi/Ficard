import Link from 'next/link';
import { Header } from '@/components/layout/Header';

const tracks = [
    {
        id: 'quant',
        title: 'Basics to Quant',
        description: 'Master the quantitative skills needed for a career in algorithmic trading, risk management, and quantitative research.',
        difficulty: 'Advanced',
        estimatedHours: 120,
        color: '#8b5cf6',
        blocks: [
            { id: 'sql', title: 'SQL Fundamentals', completed: true },
            { id: 'probability', title: 'Probability & Statistics', completed: true },
            { id: 'stochastic', title: 'Stochastic Calculus', completed: false },
            { id: 'derivatives', title: 'Derivatives Pricing', completed: false },
            { id: 'girsanov', title: "Girsanov's Theorem", completed: false },
        ],
        icon: '📊',
    },
    {
        id: 'ib',
        title: 'Investment Banking',
        description: 'Learn financial modeling, valuation techniques, and deal structuring for M&A and capital markets.',
        difficulty: 'Intermediate',
        estimatedHours: 80,
        color: '#06b6d4',
        blocks: [
            { id: 'accounting', title: 'Financial Accounting', completed: true },
            { id: 'valuation', title: 'Valuation Methods', completed: false },
            { id: 'modeling', title: 'Financial Modeling', completed: false },
            { id: 'lbo', title: 'LBO Analysis', completed: false },
        ],
        icon: '💼',
    },
    {
        id: 'consulting',
        title: 'Strategy Consulting',
        description: 'Develop frameworks for business strategy, market analysis, and problem-solving used by top consulting firms.',
        difficulty: 'Intermediate',
        estimatedHours: 60,
        color: '#f97316',
        blocks: [
            { id: 'frameworks', title: 'Case Frameworks', completed: false },
            { id: 'market', title: 'Market Sizing', completed: false },
            { id: 'profitability', title: 'Profitability Analysis', completed: false },
        ],
        icon: '🎯',
    },
];

export default function TracksPage() {
    return (
        <div>
            <Header
                title="Career Tracks"
                subtitle="Choose your path to break into finance"
            />

            <div className="grid gap-6">
                {tracks.map((track) => {
                    const completedBlocks = track.blocks.filter(b => b.completed).length;
                    const progress = Math.round((completedBlocks / track.blocks.length) * 100);

                    return (
                        <Link
                            key={track.id}
                            href={`/tracks/${track.id}`}
                            className={`card card-interactive track-card p-6`}
                            style={{ '--track-color': track.color } as React.CSSProperties}
                        >
                            <div className="flex items-start gap-6">
                                {/* Icon */}
                                <div
                                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                                    style={{ backgroundColor: `${track.color}20` }}
                                >
                                    {track.icon}
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h2 className="text-xl font-bold">{track.title}</h2>
                                        <span
                                            className="text-xs font-medium px-2 py-1 rounded-full"
                                            style={{
                                                backgroundColor: `${track.color}20`,
                                                color: track.color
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
                                                    style={{ width: `${progress}%`, background: track.color }}
                                                />
                                            </div>
                                        </div>
                                        <span className="text-sm font-medium">{progress}% complete</span>
                                        <span className="text-sm text-muted">
                                            {completedBlocks}/{track.blocks.length} blocks
                                        </span>
                                        <span className="text-sm text-muted">
                                            ~{track.estimatedHours}h
                                        </span>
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
