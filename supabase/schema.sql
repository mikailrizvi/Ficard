-- ============================================
-- FICARD DATABASE SCHEMA
-- Finance Career Accelerator & Spaced Repetition
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USERS TABLE (extends Supabase auth.users)
-- ============================================
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT,
    full_name TEXT,
    avatar_url TEXT,
    selected_track_id UUID,
    preferences JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- CAREER TRACKS
-- ============================================
CREATE TABLE public.tracks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,                    -- e.g., "Basics to Quant"
    slug TEXT UNIQUE NOT NULL,              -- e.g., "quant"
    description TEXT,
    icon_url TEXT,
    difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
    estimated_hours INTEGER,
    color TEXT,                             -- Hex color for UI
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- CURRICULUM BLOCKS (Lessons within Tracks)
-- ============================================
CREATE TABLE public.blocks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    track_id UUID NOT NULL REFERENCES public.tracks(id) ON DELETE CASCADE,
    title TEXT NOT NULL,                    -- e.g., "Probability Foundations"
    slug TEXT NOT NULL,
    content TEXT NOT NULL,                  -- Static curriculum text (Markdown)
    summary TEXT,                           -- Brief description
    order_index INTEGER NOT NULL,           -- Display order within track
    estimated_minutes INTEGER DEFAULT 30,
    prerequisites UUID[],                   -- Array of block IDs
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(track_id, slug),
    UNIQUE(track_id, order_index)
);

-- ============================================
-- USER PROGRESS ON BLOCKS
-- ============================================
CREATE TABLE public.user_block_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    block_id UUID NOT NULL REFERENCES public.blocks(id) ON DELETE CASCADE,
    status TEXT CHECK (status IN ('not_started', 'in_progress', 'completed')) DEFAULT 'not_started',
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    notes TEXT,
    time_spent_minutes INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, block_id)
);

-- ============================================
-- FLASHCARD DECKS (Buckets/Categories)
-- ============================================
CREATE TABLE public.decks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,                    -- e.g., "Derivatives"
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    category TEXT NOT NULL,                 -- e.g., "General Finance", "Accounting"
    icon_url TEXT,
    color TEXT,                             -- Hex color for UI
    is_public BOOLEAN DEFAULT true,         -- System decks vs user-created
    created_by UUID REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- FLASHCARDS
-- ============================================
CREATE TABLE public.cards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    deck_id UUID NOT NULL REFERENCES public.decks(id) ON DELETE CASCADE,
    front_text TEXT NOT NULL,               -- Question
    back_text TEXT NOT NULL,                -- Answer
    front_image_url TEXT,                   -- Optional image
    back_image_url TEXT,
    tags TEXT[],                            -- For filtering
    source_block_id UUID REFERENCES public.blocks(id), -- If AI-generated from lesson
    is_ai_generated BOOLEAN DEFAULT false,
    created_by UUID REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- SM-2 SPACED REPETITION REVIEWS
-- ============================================
CREATE TABLE public.reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    card_id UUID NOT NULL REFERENCES public.cards(id) ON DELETE CASCADE,
    
    -- SM-2 Algorithm Fields
    repetition INTEGER DEFAULT 0,           -- Number of successful reviews
    interval INTEGER DEFAULT 1,             -- Days until next review
    ease_factor NUMERIC(4,2) DEFAULT 2.50,  -- Easiness factor (min 1.30)
    
    -- Scheduling
    next_review_date DATE DEFAULT CURRENT_DATE,
    last_reviewed_at TIMESTAMPTZ,
    
    -- Stats
    total_reviews INTEGER DEFAULT 0,
    correct_count INTEGER DEFAULT 0,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, card_id)
);

-- ============================================
-- REVIEW HISTORY (for analytics)
-- ============================================
CREATE TABLE public.review_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    card_id UUID NOT NULL REFERENCES public.cards(id) ON DELETE CASCADE,
    quality INTEGER CHECK (quality >= 0 AND quality <= 5), -- SM-2 quality rating
    reviewed_at TIMESTAMPTZ DEFAULT NOW(),
    response_time_ms INTEGER,               -- How long user took to answer
    
    -- Snapshot of SM-2 values at time of review
    ease_factor_before NUMERIC(4,2),
    interval_before INTEGER,
    ease_factor_after NUMERIC(4,2),
    interval_after INTEGER
);

-- ============================================
-- DAILY ACTIVITY (for heatmap)
-- ============================================
CREATE TABLE public.daily_activity (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    activity_date DATE NOT NULL,
    cards_reviewed INTEGER DEFAULT 0,
    blocks_completed INTEGER DEFAULT 0,
    study_time_minutes INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, activity_date)
);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.decks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_block_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.review_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_activity ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can only access their own profile
CREATE POLICY "Users can view own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Tracks: Public read access
CREATE POLICY "Tracks are viewable by everyone" ON public.tracks
    FOR SELECT USING (is_active = true);

-- Blocks: Public read access
CREATE POLICY "Blocks are viewable by everyone" ON public.blocks
    FOR SELECT USING (true);

-- Decks: Public decks visible to all, private only to creator
CREATE POLICY "Public decks visible to all" ON public.decks
    FOR SELECT USING (is_public = true OR created_by = auth.uid());

-- Cards: Visible if deck is accessible
CREATE POLICY "Cards visible based on deck access" ON public.cards
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.decks 
            WHERE decks.id = cards.deck_id 
            AND (decks.is_public = true OR decks.created_by = auth.uid())
        )
    );

-- User-specific data: Users can only access their own
CREATE POLICY "Users manage own block progress" ON public.user_block_progress
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own reviews" ON public.reviews
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users view own review history" ON public.review_history
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own daily activity" ON public.daily_activity
    FOR ALL USING (auth.uid() = user_id);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX idx_blocks_track_id ON public.blocks(track_id);
CREATE INDEX idx_blocks_order ON public.blocks(track_id, order_index);
CREATE INDEX idx_cards_deck_id ON public.cards(deck_id);
CREATE INDEX idx_reviews_user_id ON public.reviews(user_id);
CREATE INDEX idx_reviews_next_date ON public.reviews(user_id, next_review_date);
CREATE INDEX idx_review_history_user ON public.review_history(user_id, reviewed_at);
CREATE INDEX idx_daily_activity_user ON public.daily_activity(user_id, activity_date);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to all tables with updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_tracks_updated_at BEFORE UPDATE ON public.tracks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_blocks_updated_at BEFORE UPDATE ON public.blocks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_decks_updated_at BEFORE UPDATE ON public.decks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_cards_updated_at BEFORE UPDATE ON public.cards
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON public.reviews
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', '')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();
