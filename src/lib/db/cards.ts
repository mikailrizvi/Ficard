import { createClient } from '@/lib/supabase/server';
import type { Card, Review } from '@/types/database';
import { getInitialSM2State } from '@/lib/sm2/algorithm';

export interface CardWithReviewState extends Card {
    deckTitle: string;
    deckColor: string | null;
    repetition: number;
    interval: number;
    easeFactor: number;
    nextReviewDate: string;
    isDue: boolean;
}

/**
 * Fetch all cards in a deck
 */
export async function getCardsByDeck(deckId: string): Promise<Card[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('cards')
        .select('*')
        .eq('deck_id', deckId)
        .order('created_at');

    if (error) {
        console.error('Error fetching cards:', error);
        return [];
    }

    return data || [];
}

/**
 * Fetch cards that are due for review
 * If no userId, returns all cards (for demo mode)
 */
export async function getDueCards(userId?: string): Promise<CardWithReviewState[]> {
    const supabase = await createClient();
    const today = new Date().toISOString().split('T')[0];

    if (!userId) {
        // Demo mode: return all cards as "new" cards
        const { data: cards, error } = await supabase
            .from('cards')
            .select(`
                *,
                decks!inner(title, color)
            `)
            .limit(20);

        if (error || !cards) {
            console.error('Error fetching cards:', error);
            return [];
        }

        const initialState = getInitialSM2State();

        return cards.map((card: Card & { decks: { title: string; color: string | null } }) => ({
            ...card,
            deckTitle: card.decks.title,
            deckColor: card.decks.color,
            repetition: initialState.repetition,
            interval: initialState.interval,
            easeFactor: initialState.easeFactor,
            nextReviewDate: today,
            isDue: true,
        }));
    }

    // With userId, fetch cards that are due based on review state
    const { data: reviews, error: reviewsError } = await supabase
        .from('reviews')
        .select(`
            *,
            cards!inner(*, decks!inner(title, color))
        `)
        .eq('user_id', userId)
        .lte('next_review_date', today);

    if (reviewsError) {
        console.error('Error fetching reviews:', reviewsError);
        return [];
    }

    // Also fetch new cards (cards without reviews for this user)
    const reviewedCardIds = reviews?.map((r: Review & { cards: Card }) => r.card_id) || [];

    const { data: newCards, error: newCardsError } = await supabase
        .from('cards')
        .select(`
            *,
            decks!inner(title, color)
        `)
        .not('id', 'in', reviewedCardIds.length > 0 ? `(${reviewedCardIds.join(',')})` : '()')
        .limit(10);

    if (newCardsError) {
        console.error('Error fetching new cards:', newCardsError);
    }

    const initialState = getInitialSM2State();

    // Combine due reviews and new cards
    const dueFromReviews = reviews?.map((review: Review & { cards: Card & { decks: { title: string; color: string | null } } }) => ({
        ...review.cards,
        deckTitle: review.cards.decks.title,
        deckColor: review.cards.decks.color,
        repetition: review.repetition,
        interval: review.interval,
        easeFactor: Number(review.ease_factor),
        nextReviewDate: review.next_review_date,
        isDue: true,
    })) || [];

    const newCardsWithState = newCards?.map((card: Card & { decks: { title: string; color: string | null } }) => ({
        ...card,
        deckTitle: card.decks.title,
        deckColor: card.decks.color,
        repetition: initialState.repetition,
        interval: initialState.interval,
        easeFactor: initialState.easeFactor,
        nextReviewDate: today,
        isDue: true,
    })) || [];

    return [...dueFromReviews, ...newCardsWithState];
}

/**
 * Get cards by deck with review state
 */
export async function getCardsByDeckWithReviewState(
    deckId: string,
    userId?: string
): Promise<CardWithReviewState[]> {
    const supabase = await createClient();
    const today = new Date().toISOString().split('T')[0];

    const { data: cards, error } = await supabase
        .from('cards')
        .select(`
            *,
            decks!inner(title, color)
        `)
        .eq('deck_id', deckId);

    if (error || !cards) {
        console.error('Error fetching cards:', error);
        return [];
    }

    const initialState = getInitialSM2State();

    if (!userId) {
        return cards.map((card: Card & { decks: { title: string; color: string | null } }) => ({
            ...card,
            deckTitle: card.decks.title,
            deckColor: card.decks.color,
            repetition: initialState.repetition,
            interval: initialState.interval,
            easeFactor: initialState.easeFactor,
            nextReviewDate: today,
            isDue: true,
        }));
    }

    // Fetch reviews for this user and deck's cards
    const cardIds = cards.map((c: Card) => c.id);
    const { data: reviews } = await supabase
        .from('reviews')
        .select('*')
        .eq('user_id', userId)
        .in('card_id', cardIds);

    const reviewMap = new Map<string, Review>();
    reviews?.forEach((r: Review) => reviewMap.set(r.card_id, r));

    return cards.map((card: Card & { decks: { title: string; color: string | null } }) => {
        const review = reviewMap.get(card.id);
        const isDue = !review || review.next_review_date <= today;

        return {
            ...card,
            deckTitle: card.decks.title,
            deckColor: card.decks.color,
            repetition: review?.repetition ?? initialState.repetition,
            interval: review?.interval ?? initialState.interval,
            easeFactor: review ? Number(review.ease_factor) : initialState.easeFactor,
            nextReviewDate: review?.next_review_date ?? today,
            isDue,
        };
    });
}
