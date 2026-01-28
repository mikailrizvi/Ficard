import Link from 'next/link';
import { Header } from '@/components/layout/Header';

const decks = [
    {
        id: 'general-finance',
        title: 'General Finance',
        description: 'Core concepts in corporate finance, time value of money, and financial statements.',
        category: 'Foundation',
        totalCards: 156,
        dueCards: 12,
        masteredCards: 89,
        color: '#0c85ff',
        icon: '💰',
    },
    {
        id: 'accounting',
        title: 'Accounting',
        description: 'Financial accounting principles, income statements, balance sheets, and cash flows.',
        category: 'Foundation',
        totalCards: 124,
        dueCards: 8,
        masteredCards: 67,
        color: '#22c55e',
        icon: '📒',
    },
    {
        id: 'derivatives',
        title: 'Derivatives',
        description: 'Options, futures, swaps, and other derivative instruments with pricing models.',
        category: 'Advanced',
        totalCards: 98,
        dueCards: 4,
        masteredCards: 23,
        color: '#8b5cf6',
        icon: '📈',
    },
    {
        id: 'valuation',
        title: 'Valuation',
        description: 'DCF, comparables, precedent transactions, and other valuation methodologies.',
        category: 'Core',
        totalCards: 87,
        dueCards: 0,
        masteredCards: 12,
        color: '#f97316',
        icon: '🎯',
    },
    {
        id: 'probability',
        title: 'Probability & Stats',
        description: 'Probability theory, statistical inference, and quantitative methods.',
        category: 'Quantitative',
        totalCards: 112,
        dueCards: 6,
        masteredCards: 45,
        color: '#06b6d4',
        icon: '🎲',
    },
];

export default function CardsPage() {
    const totalDue = decks.reduce((sum, d) => sum + d.dueCards, 0);

    return (
        <div>
            <Header
                title="Flashcard Decks"
                subtitle="Master finance concepts with spaced repetition"
                action={
                    totalDue > 0 ? (
                        <Link href="/cards/study" className="btn btn-primary">
                            Study {totalDue} due cards
                        </Link>
                    ) : null
                }
            />

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="stat-card">
                    <div className="stat-value text-primary-500">{totalDue}</div>
                    <div className="stat-label">Cards Due Today</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value text-success-500">
                        {decks.reduce((sum, d) => sum + d.masteredCards, 0)}
                    </div>
                    <div className="stat-label">Cards Mastered</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{decks.length}</div>
                    <div className="stat-label">Total Decks</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">
                        {decks.reduce((sum, d) => sum + d.totalCards, 0)}
                    </div>
                    <div className="stat-label">Total Cards</div>
                </div>
            </div>

            {/* Deck Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 stagger-animation">
                {decks.map((deck) => {
                    const masteryPercent = Math.round((deck.masteredCards / deck.totalCards) * 100);

                    return (
                        <Link
                            key={deck.id}
                            href={`/cards/${deck.id}`}
                            className="card card-interactive p-5"
                        >
                            <div className="flex items-start gap-4 mb-4">
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                                    style={{ backgroundColor: `${deck.color}20` }}
                                >
                                    {deck.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold mb-1">{deck.title}</h3>
                                    <span
                                        className="text-xs font-medium px-2 py-0.5 rounded-full"
                                        style={{
                                            backgroundColor: `${deck.color}20`,
                                            color: deck.color
                                        }}
                                    >
                                        {deck.category}
                                    </span>
                                </div>
                            </div>

                            <p className="text-sm text-muted mb-4 line-clamp-2">
                                {deck.description}
                            </p>

                            {/* Progress */}
                            <div className="mb-3">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-muted">Mastery</span>
                                    <span className="font-medium">{masteryPercent}%</span>
                                </div>
                                <div className="progress-bar h-1.5">
                                    <div
                                        className="progress-bar-fill"
                                        style={{ width: `${masteryPercent}%`, background: deck.color }}
                                    />
                                </div>
                            </div>

                            {/* Stats Row */}
                            <div className="flex justify-between text-sm">
                                <span className="text-muted">{deck.totalCards} cards</span>
                                {deck.dueCards > 0 && (
                                    <span className="text-primary-500 font-medium">
                                        {deck.dueCards} due
                                    </span>
                                )}
                            </div>
                        </Link>
                    );
                })}

                {/* Add Custom Deck Card */}
                <button className="card p-5 border-2 border-dashed border-gray-300 hover:border-primary-500 transition-colors flex flex-col items-center justify-center gap-2 text-muted hover:text-foreground">
                    <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                    </div>
                    <span className="font-medium">Create Custom Deck</span>
                </button>
            </div>
        </div>
    );
}
