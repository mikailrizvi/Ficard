'use server';

import { createClient } from '@/lib/supabase/server';
import { calculateSM2, type SM2Result } from '@/lib/sm2/algorithm';

export interface ReviewResult {
    success: boolean;
    error?: string;
    review?: {
        cardId: string;
        nextReviewDate: string;
        interval: number;
        easeFactor: number;
        repetition: number;
    };
}

/**
 * Save a review for a card
 * Creates a new review record or updates existing one
 */
export async function saveReview(
    userId: string,
    cardId: string,
    quality: number,
    responseTimeMs?: number
): Promise<ReviewResult> {
    const supabase = await createClient();

    // Get or create review state
    const { data: existingReview } = await supabase
        .from('reviews')
        .select('*')
        .eq('user_id', userId)
        .eq('card_id', cardId)
        .single();

    const currentState = existingReview
        ? {
            repetition: existingReview.repetition,
            interval: existingReview.interval,
            easeFactor: Number(existingReview.ease_factor),
        }
        : {
            repetition: 0,
            interval: 1,
            easeFactor: 2.5,
        };

    // Calculate new SM-2 state
    const result: SM2Result = calculateSM2(quality, currentState);
    const now = new Date().toISOString();
    const nextReviewDate = result.nextReviewDate.toISOString().split('T')[0];

    // Save review history
    const { error: historyError } = await supabase
        .from('review_history')
        .insert({
            user_id: userId,
            card_id: cardId,
            quality,
            response_time_ms: responseTimeMs,
            ease_factor_before: currentState.easeFactor,
            interval_before: currentState.interval,
            ease_factor_after: result.easeFactor,
            interval_after: result.interval,
            reviewed_at: now,
        });

    if (historyError) {
        console.error('Error saving review history:', historyError);
    }

    // Upsert review record
    const reviewData = {
        user_id: userId,
        card_id: cardId,
        repetition: result.repetition,
        interval: result.interval,
        ease_factor: result.easeFactor,
        next_review_date: nextReviewDate,
        last_reviewed_at: now,
        total_reviews: (existingReview?.total_reviews || 0) + 1,
        correct_count: (existingReview?.correct_count || 0) + (quality >= 3 ? 1 : 0),
        updated_at: now,
    };

    const { error: reviewError } = existingReview
        ? await supabase
            .from('reviews')
            .update(reviewData)
            .eq('id', existingReview.id)
        : await supabase
            .from('reviews')
            .insert(reviewData);

    if (reviewError) {
        console.error('Error saving review:', reviewError);
        return { success: false, error: reviewError.message };
    }

    return {
        success: true,
        review: {
            cardId,
            nextReviewDate,
            interval: result.interval,
            easeFactor: result.easeFactor,
            repetition: result.repetition,
        },
    };
}

/**
 * Update daily activity after a study session
 */
export async function updateDailyActivity(
    userId: string,
    cardsReviewed: number,
    studyTimeMinutes: number
): Promise<boolean> {
    const supabase = await createClient();
    const today = new Date().toISOString().split('T')[0];

    // Check if activity record exists for today
    const { data: existing } = await supabase
        .from('daily_activity')
        .select('*')
        .eq('user_id', userId)
        .eq('activity_date', today)
        .single();

    if (existing) {
        // Update existing record
        const { error } = await supabase
            .from('daily_activity')
            .update({
                cards_reviewed: existing.cards_reviewed + cardsReviewed,
                study_time_minutes: existing.study_time_minutes + studyTimeMinutes,
                updated_at: new Date().toISOString(),
            })
            .eq('id', existing.id);

        if (error) {
            console.error('Error updating daily activity:', error);
            return false;
        }
    } else {
        // Insert new record
        const { error } = await supabase
            .from('daily_activity')
            .insert({
                user_id: userId,
                activity_date: today,
                cards_reviewed: cardsReviewed,
                study_time_minutes: studyTimeMinutes,
            });

        if (error) {
            console.error('Error inserting daily activity:', error);
            return false;
        }
    }

    return true;
}

/**
 * Get review state for a specific card
 */
export async function getReviewState(userId: string, cardId: string) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('user_id', userId)
        .eq('card_id', cardId)
        .single();

    if (error) {
        return null;
    }

    return data;
}
