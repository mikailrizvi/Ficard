import { createClient } from '@/lib/supabase/server';
import type { Deck } from '@/types/database';

export interface DeckWithStats extends Deck {
    totalCards: number;
    dueCards: number;
    masteredCards: number;
    icon?: string;
}

/**
 * Fetch all public decks
 */
export async function getDecks(): Promise<Deck[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('decks')
        .select('*')
        .eq('is_public', true)
        .order('title');

    if (error) {
        console.error('Error fetching decks:', error);
        return [];
    }

    return data || [];
}

/**
 * Fetch all decks with card statistics
 * If userId is provided, calculates due and mastered cards based on user's review state
 */
export async function getDecksWithStats(userId?: string): Promise<DeckWithStats[]> {
    const supabase = await createClient();

    // Fetch all public decks
    const { data: decks, error: decksError } = await supabase
        .from('decks')
        .select('*')
        .eq('is_public', true)
        .order('title');

    if (decksError || !decks) {
        console.error('Error fetching decks:', decksError);
        return [];
    }

    // Fetch card counts per deck
    const { data: cards, error: cardsError } = await supabase
        .from('cards')
        .select('id, deck_id');

    if (cardsError) {
        console.error('Error fetching cards:', cardsError);
    }

    // Count cards per deck
    const cardCountMap = new Map<string, number>();
    const cardIdsByDeck = new Map<string, string[]>();

    cards?.forEach((card) => {
        const count = cardCountMap.get(card.deck_id) || 0;
        cardCountMap.set(card.deck_id, count + 1);

        const ids = cardIdsByDeck.get(card.deck_id) || [];
        ids.push(card.id);
        cardIdsByDeck.set(card.deck_id, ids);
    });

    // Initialize due and mastered counts
    const dueCountMap = new Map<string, number>();
    const masteredCountMap = new Map<string, number>();

    // If user is provided, calculate due and mastered cards
    if (userId) {
        const today = new Date().toISOString().split('T')[0];

        const { data: reviews } = await supabase
            .from('reviews')
            .select('card_id, next_review_date, repetition, cards!inner(deck_id)')
            .eq('user_id', userId);

        if (reviews) {
            reviews.forEach((review: {
                card_id: string;
                next_review_date: string;
                repetition: number;
                cards: { deck_id: string };
            }) => {
                const deckId = review.cards.deck_id;

                // Card is due if next_review_date <= today
                if (review.next_review_date <= today) {
                    const dueCount = dueCountMap.get(deckId) || 0;
                    dueCountMap.set(deckId, dueCount + 1);
                }

                // Card is mastered if repetition >= 5
                if (review.repetition >= 5) {
                    const masteredCount = masteredCountMap.get(deckId) || 0;
                    masteredCountMap.set(deckId, masteredCount + 1);
                }
            });
        }
    } else {
        // Without a user, show all cards as "due" (new cards)
        cards?.forEach((card) => {
            const count = dueCountMap.get(card.deck_id) || 0;
            dueCountMap.set(card.deck_id, count + 1);
        });
    }

    // Map icons based on category
    const categoryIcons: Record<string, string> = {
        'Foundation': '💰',
        'Advanced': '📈',
        'Core': '🎯',
        'Quantitative': '🎲',
    };

    return decks.map((deck) => ({
        ...deck,
        totalCards: cardCountMap.get(deck.id) || 0,
        dueCards: dueCountMap.get(deck.id) || 0,
        masteredCards: masteredCountMap.get(deck.id) || 0,
        icon: categoryIcons[deck.category] || '📚',
    }));
}

/**
 * Fetch a single deck by slug with stats
 */
export async function getDeckBySlug(slug: string, userId?: string): Promise<DeckWithStats | null> {
    const supabase = await createClient();

    const { data: deck, error } = await supabase
        .from('decks')
        .select('*')
        .eq('slug', slug)
        .single();

    if (error || !deck) {
        console.error('Error fetching deck:', error);
        return null;
    }

    // Get card count
    const { count: totalCards } = await supabase
        .from('cards')
        .select('*', { count: 'exact', head: true })
        .eq('deck_id', deck.id);

    return {
        ...deck,
        totalCards: totalCards || 0,
        dueCards: 0, // Calculate if needed with userId
        masteredCards: 0,
    };
}
