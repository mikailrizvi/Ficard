import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { calculateSM2 } from '@/lib/sm2/algorithm';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { cardId, quality, responseTimeMs } = body;

        if (!cardId || quality === undefined) {
            return NextResponse.json(
                { error: 'Missing cardId or quality' },
                { status: 400 }
            );
        }

        const supabase = await createClient();

        // In demo mode without auth, we'll use a mock user ID
        // This will be replaced with real auth in Phase 2
        const mockUserId = '00000000-0000-0000-0000-000000000001';

        // Get or create the review state
        const { data: existingReview } = await supabase
            .from('reviews')
            .select('*')
            .eq('user_id', mockUserId)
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
        const result = calculateSM2(quality, currentState);
        const now = new Date().toISOString();
        const nextReviewDate = result.nextReviewDate.toISOString().split('T')[0];

        // Save review history
        await supabase
            .from('review_history')
            .insert({
                user_id: mockUserId,
                card_id: cardId,
                quality,
                response_time_ms: responseTimeMs,
                ease_factor_before: currentState.easeFactor,
                interval_before: currentState.interval,
                ease_factor_after: result.easeFactor,
                interval_after: result.interval,
                reviewed_at: now,
            });

        // Upsert review record
        const reviewData = {
            user_id: mockUserId,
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

        if (existingReview) {
            await supabase
                .from('reviews')
                .update(reviewData)
                .eq('id', existingReview.id);
        } else {
            await supabase
                .from('reviews')
                .insert(reviewData);
        }

        // Update daily activity
        const today = now.split('T')[0];
        const { data: existingActivity } = await supabase
            .from('daily_activity')
            .select('*')
            .eq('user_id', mockUserId)
            .eq('activity_date', today)
            .single();

        if (existingActivity) {
            await supabase
                .from('daily_activity')
                .update({
                    cards_reviewed: existingActivity.cards_reviewed + 1,
                    updated_at: now,
                })
                .eq('id', existingActivity.id);
        } else {
            await supabase
                .from('daily_activity')
                .insert({
                    user_id: mockUserId,
                    activity_date: today,
                    cards_reviewed: 1,
                    study_time_minutes: 0,
                });
        }

        return NextResponse.json({
            success: true,
            review: {
                cardId,
                nextReviewDate,
                interval: result.interval,
                easeFactor: result.easeFactor,
                repetition: result.repetition,
            },
        });
    } catch (error) {
        console.error('Error saving review:', error);
        return NextResponse.json(
            { error: 'Failed to save review' },
            { status: 500 }
        );
    }
}
