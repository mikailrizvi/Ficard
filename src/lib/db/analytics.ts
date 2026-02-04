import { createClient } from '@/lib/supabase/server';

export interface ReviewStats {
    totalReviews: number;
    correctCount: number;
    retentionRate: number;
    streakDays: number;
    cardsReviewedToday: number;
}

export interface DailyActivityData {
    date: string;
    cardsReviewed: number;
    studyTimeMinutes: number;
}

export interface WeeklyReviewData {
    day: string;
    count: number;
}

/**
 * Get overall review statistics for a user
 */
export async function getReviewStats(userId?: string): Promise<ReviewStats> {
    const defaultStats: ReviewStats = {
        totalReviews: 0,
        correctCount: 0,
        retentionRate: 0,
        streakDays: 0,
        cardsReviewedToday: 0,
    };

    if (!userId) {
        // Return demo stats
        return {
            totalReviews: 247,
            correctCount: 210,
            retentionRate: 85,
            streakDays: 7,
            cardsReviewedToday: 24,
        };
    }

    const supabase = await createClient();

    // Get aggregate review stats
    const { data: reviews } = await supabase
        .from('reviews')
        .select('total_reviews, correct_count')
        .eq('user_id', userId);

    let totalReviews = 0;
    let correctCount = 0;

    reviews?.forEach((r) => {
        totalReviews += r.total_reviews || 0;
        correctCount += r.correct_count || 0;
    });

    const retentionRate = totalReviews > 0
        ? Math.round((correctCount / totalReviews) * 100)
        : 0;

    // Get today's activity
    const today = new Date().toISOString().split('T')[0];
    const { data: todayActivity } = await supabase
        .from('daily_activity')
        .select('cards_reviewed')
        .eq('user_id', userId)
        .eq('activity_date', today)
        .single();

    // Calculate streak
    const streakDays = await calculateStreak(userId);

    return {
        totalReviews,
        correctCount,
        retentionRate,
        streakDays,
        cardsReviewedToday: todayActivity?.cards_reviewed || 0,
    };
}

/**
 * Calculate current study streak
 */
async function calculateStreak(userId: string): Promise<number> {
    const supabase = await createClient();

    const { data: activities } = await supabase
        .from('daily_activity')
        .select('activity_date, cards_reviewed')
        .eq('user_id', userId)
        .gt('cards_reviewed', 0)
        .order('activity_date', { ascending: false })
        .limit(365);

    if (!activities || activities.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < activities.length; i++) {
        const activityDate = new Date(activities[i].activity_date);
        activityDate.setHours(0, 0, 0, 0);

        const expectedDate = new Date(today);
        expectedDate.setDate(today.getDate() - i);

        if (activityDate.getTime() === expectedDate.getTime()) {
            streak++;
        } else if (i === 0) {
            // Check if yesterday is present (streak not broken yet today)
            const yesterday = new Date(today);
            yesterday.setDate(today.getDate() - 1);
            if (activityDate.getTime() === yesterday.getTime()) {
                streak++;
            } else {
                break;
            }
        } else {
            break;
        }
    }

    return streak;
}

/**
 * Get daily activity data for heatmap
 */
export async function getDailyActivityHeatmap(
    userId?: string,
    days: number = 84 // 12 weeks
): Promise<DailyActivityData[]> {
    if (!userId) {
        // Return demo data
        return generateDemoHeatmapData(days);
    }

    const supabase = await createClient();

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    const startDateStr = startDate.toISOString().split('T')[0];

    const { data, error } = await supabase
        .from('daily_activity')
        .select('activity_date, cards_reviewed, study_time_minutes')
        .eq('user_id', userId)
        .gte('activity_date', startDateStr)
        .order('activity_date');

    if (error) {
        console.error('Error fetching daily activity:', error);
        return [];
    }

    // Fill in missing dates with zeros
    const result: DailyActivityData[] = [];
    const dataMap = new Map<string, DailyActivityData>();

    data?.forEach((d) => {
        dataMap.set(d.activity_date, {
            date: d.activity_date,
            cardsReviewed: d.cards_reviewed,
            studyTimeMinutes: d.study_time_minutes,
        });
    });

    for (let i = 0; i < days; i++) {
        const date = new Date();
        date.setDate(date.getDate() - (days - 1 - i));
        const dateStr = date.toISOString().split('T')[0];

        result.push(dataMap.get(dateStr) || {
            date: dateStr,
            cardsReviewed: 0,
            studyTimeMinutes: 0,
        });
    }

    return result;
}

/**
 * Get weekly review counts for chart
 */
export async function getWeeklyReviews(userId?: string): Promise<WeeklyReviewData[]> {
    if (!userId) {
        // Return demo data
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        return days.map((day) => ({
            day,
            count: Math.floor(Math.random() * 30) + 5,
        }));
    }

    const supabase = await createClient();

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekAgoStr = weekAgo.toISOString().split('T')[0];

    const { data } = await supabase
        .from('daily_activity')
        .select('activity_date, cards_reviewed')
        .eq('user_id', userId)
        .gte('activity_date', weekAgoStr)
        .order('activity_date');

    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const result: WeeklyReviewData[] = [];

    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        const dayName = dayNames[date.getDay()];

        const activity = data?.find((d) => d.activity_date === dateStr);
        result.push({
            day: dayName,
            count: activity?.cards_reviewed || 0,
        });
    }

    return result;
}

/**
 * Get recent review activity for dashboard
 */
export async function getRecentActivity(userId?: string, limit: number = 5) {
    if (!userId) {
        // Return demo data
        return [
            { type: 'review', text: 'Reviewed 15 Derivatives flashcards', time: '2 hours ago' },
            { type: 'lesson', text: 'Completed "Probability Foundations"', time: '5 hours ago' },
            { type: 'achievement', text: 'Earned 7-day streak badge!', time: '1 day ago' },
        ];
    }

    const supabase = await createClient();

    const { data: reviews } = await supabase
        .from('review_history')
        .select(`
            reviewed_at,
            cards!inner(deck_id, decks!inner(title))
        `)
        .eq('user_id', userId)
        .order('reviewed_at', { ascending: false })
        .limit(limit);

    // Group by deck and format
    const activity: { type: string; text: string; time: string }[] = [];
    const deckCounts = new Map<string, { title: string; count: number; time: string }>();

    reviews?.forEach((r: { reviewed_at: string; cards: { decks: { title: string } } }) => {
        const deckTitle = r.cards.decks.title;
        const existing = deckCounts.get(deckTitle);
        if (existing) {
            existing.count++;
        } else {
            deckCounts.set(deckTitle, {
                title: deckTitle,
                count: 1,
                time: formatTimeAgo(new Date(r.reviewed_at)),
            });
        }
    });

    deckCounts.forEach((v) => {
        activity.push({
            type: 'review',
            text: `Reviewed ${v.count} ${v.title} flashcards`,
            time: v.time,
        });
    });

    return activity;
}

function generateDemoHeatmapData(days: number): DailyActivityData[] {
    const result: DailyActivityData[] = [];

    for (let i = 0; i < days; i++) {
        const date = new Date();
        date.setDate(date.getDate() - (days - 1 - i));
        const dateStr = date.toISOString().split('T')[0];

        // Generate somewhat realistic activity pattern
        const dayOfWeek = date.getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
        const baseActivity = isWeekend ? 5 : 15;
        const variance = Math.floor(Math.random() * 20);
        const skipDay = Math.random() > 0.85;

        result.push({
            date: dateStr,
            cardsReviewed: skipDay ? 0 : baseActivity + variance,
            studyTimeMinutes: skipDay ? 0 : (baseActivity + variance) * 2,
        });
    }

    return result;
}

function formatTimeAgo(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays === 1) return 'Yesterday';
    return `${diffDays} days ago`;
}
