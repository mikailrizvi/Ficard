'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { calculateSM2, getInitialSM2State, getQualityLabel } from '@/lib/sm2/algorithm';
import type { QualityRating } from '@/types/cards';

// Mock data for demonstration
const mockCards = [
    {
        id: '1',
        front_text: 'What is the formula for Present Value?',
        back_text: 'PV = FV / (1 + r)^n\n\nWhere:\n• PV = Present Value\n• FV = Future Value\n• r = Discount Rate\n• n = Number of Periods',
        deckTitle: 'General Finance',
        repetition: 2,
        interval: 6,
        easeFactor: 2.5,
    },
    {
        id: '2',
        front_text: 'What is the difference between Enterprise Value and Equity Value?',
        back_text: 'Enterprise Value (EV) = Equity Value + Net Debt\n\nEquity Value represents value to shareholders only.\nEV represents value to all capital providers (debt + equity).',
        deckTitle: 'Valuation',
        repetition: 1,
        interval: 1,
        easeFactor: 2.3,
    },
    {
        id: '3',
        front_text: 'What is the Black-Scholes formula used for?',
        back_text: 'The Black-Scholes formula is used to price European-style options.\n\nIt calculates the theoretical fair value of options based on:\n• Current stock price\n• Strike price\n• Time to expiration\n• Risk-free rate\n• Volatility',
        deckTitle: 'Derivatives',
        repetition: 0,
        interval: 1,
        easeFactor: 2.5,
    },
];

const ratingButtons: { quality: QualityRating; label: string; class: string; shortcut: string }[] = [
    { quality: 0, label: 'Again', class: 'fail', shortcut: '1' },
    { quality: 2, label: 'Hard', class: 'hard', shortcut: '2' },
    { quality: 4, label: 'Good', class: 'good', shortcut: '3' },
    { quality: 5, label: 'Easy', class: 'easy', shortcut: '4' },
];

export default function StudyPage() {
    const [cards] = useState(mockCards);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [sessionStats, setSessionStats] = useState({
        reviewed: 0,
        correct: 0,
        incorrect: 0,
    });
    const [isComplete, setIsComplete] = useState(false);

    const currentCard = cards[currentIndex];

    const handleFlip = useCallback(() => {
        setIsFlipped(true);
    }, []);

    const handleRate = useCallback((quality: QualityRating) => {
        const card = cards[currentIndex];

        // Calculate new SM-2 values (in production, save to Supabase)
        const result = calculateSM2(quality, {
            repetition: card.repetition,
            interval: card.interval,
            easeFactor: card.easeFactor,
        });

        console.log(`Card rated ${getQualityLabel(quality)}:`, result);

        // Update stats
        setSessionStats(prev => ({
            reviewed: prev.reviewed + 1,
            correct: quality >= 3 ? prev.correct + 1 : prev.correct,
            incorrect: quality < 3 ? prev.incorrect + 1 : prev.incorrect,
        }));

        // Move to next card
        if (currentIndex < cards.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setIsFlipped(false);
        } else {
            setIsComplete(true);
        }
    }, [cards, currentIndex]);

    // Keyboard shortcuts
    if (typeof window !== 'undefined') {
        document.onkeydown = (e) => {
            if (!isFlipped && e.key === ' ') {
                e.preventDefault();
                handleFlip();
            } else if (isFlipped) {
                const rating = ratingButtons.find(r => r.shortcut === e.key);
                if (rating) {
                    handleRate(rating.quality);
                }
            }
        };
    }

    if (isComplete) {
        const accuracy = sessionStats.reviewed > 0
            ? Math.round((sessionStats.correct / sessionStats.reviewed) * 100)
            : 0;

        return (
            <div className="min-h-screen bg-background flex items-center justify-center p-4">
                <div className="card p-8 max-w-md w-full text-center animate-slide-up">
                    <div className="text-6xl mb-4">🎉</div>
                    <h1 className="text-2xl font-bold mb-2">Session Complete!</h1>
                    <p className="text-muted mb-6">Great job on your study session.</p>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="stat-card">
                            <div className="stat-value text-foreground">{sessionStats.reviewed}</div>
                            <div className="stat-label">Reviewed</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value text-success-500">{sessionStats.correct}</div>
                            <div className="stat-label">Correct</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value text-primary-500">{accuracy}%</div>
                            <div className="stat-label">Accuracy</div>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Link href="/cards" className="btn btn-secondary flex-1">
                            Back to Decks
                        </Link>
                        <button
                            onClick={() => {
                                setCurrentIndex(0);
                                setIsFlipped(false);
                                setSessionStats({ reviewed: 0, correct: 0, incorrect: 0 });
                                setIsComplete(false);
                            }}
                            className="btn btn-primary flex-1"
                        >
                            Study Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Header */}
            <header className="p-4 flex items-center justify-between border-b border-subtle">
                <Link href="/cards" className="btn btn-ghost btn-sm">
                    ← Back
                </Link>
                <div className="text-sm text-muted">
                    {currentIndex + 1} / {cards.length}
                </div>
                <div className="text-sm font-medium">
                    <span className="text-success-500">{sessionStats.correct}</span>
                    {' / '}
                    <span className="text-error-500">{sessionStats.incorrect}</span>
                </div>
            </header>

            {/* Progress Bar */}
            <div className="progress-bar h-1 rounded-none">
                <div
                    className="progress-bar-fill rounded-none"
                    style={{ width: `${((currentIndex) / cards.length) * 100}%` }}
                />
            </div>

            {/* Main Content */}
            <main className="flex-1 flex flex-col items-center justify-center p-6">
                {/* Deck Badge */}
                <div className="mb-4">
                    <span className="text-sm text-muted px-3 py-1 rounded-full bg-secondary">
                        {currentCard.deckTitle}
                    </span>
                </div>

                {/* Flashcard */}
                <div
                    className={`flashcard ${isFlipped ? 'flipped' : ''} cursor-pointer`}
                    onClick={!isFlipped ? handleFlip : undefined}
                >
                    <div className="flashcard-inner">
                        <div className="flashcard-front">
                            <p className="text-lg font-medium">{currentCard.front_text}</p>
                            {!isFlipped && (
                                <p className="text-sm text-muted mt-4">
                                    Click or press Space to reveal
                                </p>
                            )}
                        </div>
                        <div className="flashcard-back">
                            <p className="text-base whitespace-pre-line">{currentCard.back_text}</p>
                        </div>
                    </div>
                </div>

                {/* Rating Buttons */}
                {isFlipped && (
                    <div className="mt-8 animate-slide-up">
                        <p className="text-sm text-muted text-center mb-4">
                            How well did you know this?
                        </p>
                        <div className="rating-buttons">
                            {ratingButtons.map((btn) => (
                                <button
                                    key={btn.quality}
                                    onClick={() => handleRate(btn.quality)}
                                    className={`rating-btn ${btn.class}`}
                                >
                                    {btn.label}
                                    <span className="ml-1 opacity-60 text-xs">({btn.shortcut})</span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </main>

            {/* Keyboard Hints */}
            <footer className="p-4 text-center text-xs text-muted border-t border-subtle">
                Keyboard: Space to flip • 1-4 to rate
            </footer>
        </div>
    );
}
