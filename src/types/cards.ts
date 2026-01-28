export interface CardWithReview {
    id: string;
    front_text: string;
    back_text: string;
    front_image_url: string | null;
    back_image_url: string | null;
    tags: string[] | null;
    deckTitle: string;
    deckColor: string | null;
    // Review state
    repetition: number;
    interval: number;
    easeFactor: number;
    nextReviewDate: Date;
    isDue: boolean;
}

export interface DeckWithStats {
    id: string;
    title: string;
    slug: string;
    description: string | null;
    category: string;
    color: string | null;
    icon_url: string | null;
    totalCards: number;
    dueCards: number;
    masteredCards: number;
}

export interface StudySessionStats {
    cardsReviewed: number;
    correctCount: number;
    incorrectCount: number;
    averageEaseFactor: number;
    timeSpentMs: number;
}

export type QualityRating = 0 | 1 | 2 | 3 | 4 | 5;

export interface StudySessionState {
    currentCardIndex: number;
    cards: CardWithReview[];
    showingAnswer: boolean;
    sessionStats: StudySessionStats;
    startTime: number;
}
