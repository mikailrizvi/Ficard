/**
 * SM-2 Spaced Repetition Algorithm Implementation
 * Based on the SuperMemo-2 algorithm by Piotr Wozniak
 * 
 * Quality ratings:
 * 0 - Complete blackout, no memory
 * 1 - Incorrect response, but upon seeing the answer, remembered
 * 2 - Incorrect response, but answer seemed easy to recall
 * 3 - Correct response with serious difficulty
 * 4 - Correct response after some hesitation
 * 5 - Perfect response with no hesitation
 */

export interface SM2State {
    repetition: number;    // Number of consecutive correct reviews
    interval: number;      // Days until next review
    easeFactor: number;    // Easiness factor (min 1.3)
}

export interface SM2Result extends SM2State {
    nextReviewDate: Date;
}

/**
 * Calculate the next review state using the SM-2 algorithm
 */
export function calculateSM2(
    quality: number,
    currentState: SM2State
): SM2Result {
    const { repetition, interval, easeFactor } = currentState;

    // Clamp quality between 0-5
    const q = Math.max(0, Math.min(5, Math.round(quality)));

    // Calculate new ease factor
    // EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    let newEaseFactor = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
    newEaseFactor = Math.max(1.3, newEaseFactor); // Minimum ease factor is 1.3

    let newRepetition: number;
    let newInterval: number;

    if (q < 3) {
        // Failed review: reset repetition count, review again soon
        newRepetition = 0;
        newInterval = 1;
    } else {
        // Successful review
        newRepetition = repetition + 1;

        if (repetition === 0) {
            // First successful review
            newInterval = 1;
        } else if (repetition === 1) {
            // Second successful review
            newInterval = 6;
        } else {
            // Subsequent reviews: multiply previous interval by ease factor
            newInterval = Math.round(interval * newEaseFactor);
        }
    }

    // Calculate next review date
    const nextReviewDate = new Date();
    nextReviewDate.setDate(nextReviewDate.getDate() + newInterval);
    nextReviewDate.setHours(0, 0, 0, 0); // Normalize to start of day

    return {
        repetition: newRepetition,
        interval: newInterval,
        easeFactor: Number(newEaseFactor.toFixed(2)),
        nextReviewDate,
    };
}

/**
 * Get the initial SM-2 state for a new card
 */
export function getInitialSM2State(): SM2State {
    return {
        repetition: 0,
        interval: 1,
        easeFactor: 2.5, // Default ease factor
    };
}

/**
 * Get cards that are due for review
 */
export function isDueForReview(nextReviewDate: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return nextReviewDate <= today;
}

/**
 * Get the quality rating label
 */
export function getQualityLabel(quality: number): string {
    const labels: Record<number, string> = {
        0: 'Blackout',
        1: 'Failed',
        2: 'Hard',
        3: 'Difficult',
        4: 'Good',
        5: 'Perfect',
    };
    return labels[quality] || 'Unknown';
}

/**
 * Calculate retention rate from review history
 */
export function calculateRetentionRate(
    totalReviews: number,
    correctCount: number
): number {
    if (totalReviews === 0) return 0;
    return Math.round((correctCount / totalReviews) * 100);
}
