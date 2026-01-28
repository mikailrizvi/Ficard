export interface Profile {
    id: string;
    email: string | null;
    full_name: string | null;
    avatar_url: string | null;
    selected_track_id: string | null;
    preferences: Record<string, unknown>;
    created_at: string;
    updated_at: string;
}

export interface Track {
    id: string;
    title: string;
    slug: string;
    description: string | null;
    icon_url: string | null;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    estimated_hours: number | null;
    color: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface Block {
    id: string;
    track_id: string;
    title: string;
    slug: string;
    content: string;
    summary: string | null;
    order_index: number;
    estimated_minutes: number;
    prerequisites: string[] | null;
    created_at: string;
    updated_at: string;
}

export interface UserBlockProgress {
    id: string;
    user_id: string;
    block_id: string;
    status: 'not_started' | 'in_progress' | 'completed';
    started_at: string | null;
    completed_at: string | null;
    notes: string | null;
    time_spent_minutes: number;
    created_at: string;
    updated_at: string;
}

export interface Deck {
    id: string;
    title: string;
    slug: string;
    description: string | null;
    category: string;
    icon_url: string | null;
    color: string | null;
    is_public: boolean;
    created_by: string | null;
    created_at: string;
    updated_at: string;
}

export interface Card {
    id: string;
    deck_id: string;
    front_text: string;
    back_text: string;
    front_image_url: string | null;
    back_image_url: string | null;
    tags: string[] | null;
    source_block_id: string | null;
    is_ai_generated: boolean;
    created_by: string | null;
    created_at: string;
    updated_at: string;
}

export interface Review {
    id: string;
    user_id: string;
    card_id: string;
    repetition: number;
    interval: number;
    ease_factor: number;
    next_review_date: string;
    last_reviewed_at: string | null;
    total_reviews: number;
    correct_count: number;
    created_at: string;
    updated_at: string;
}

export interface ReviewHistory {
    id: string;
    user_id: string;
    card_id: string;
    quality: number;
    reviewed_at: string;
    response_time_ms: number | null;
    ease_factor_before: number | null;
    interval_before: number | null;
    ease_factor_after: number | null;
    interval_after: number | null;
}

export interface DailyActivity {
    id: string;
    user_id: string;
    activity_date: string;
    cards_reviewed: number;
    blocks_completed: number;
    study_time_minutes: number;
    created_at: string;
    updated_at: string;
}

// Database type for Supabase client
export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: Profile;
                Insert: Partial<Profile> & { id: string };
                Update: Partial<Profile>;
            };
            tracks: {
                Row: Track;
                Insert: Partial<Track> & { title: string; slug: string };
                Update: Partial<Track>;
            };
            blocks: {
                Row: Block;
                Insert: Partial<Block> & { track_id: string; title: string; slug: string; content: string; order_index: number };
                Update: Partial<Block>;
            };
            user_block_progress: {
                Row: UserBlockProgress;
                Insert: Partial<UserBlockProgress> & { user_id: string; block_id: string };
                Update: Partial<UserBlockProgress>;
            };
            decks: {
                Row: Deck;
                Insert: Partial<Deck> & { title: string; slug: string; category: string };
                Update: Partial<Deck>;
            };
            cards: {
                Row: Card;
                Insert: Partial<Card> & { deck_id: string; front_text: string; back_text: string };
                Update: Partial<Card>;
            };
            reviews: {
                Row: Review;
                Insert: Partial<Review> & { user_id: string; card_id: string };
                Update: Partial<Review>;
            };
            review_history: {
                Row: ReviewHistory;
                Insert: Partial<ReviewHistory> & { user_id: string; card_id: string };
                Update: Partial<ReviewHistory>;
            };
            daily_activity: {
                Row: DailyActivity;
                Insert: Partial<DailyActivity> & { user_id: string; activity_date: string };
                Update: Partial<DailyActivity>;
            };
        };
    };
}
