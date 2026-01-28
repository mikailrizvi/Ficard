export interface TrackWithBlocks {
    id: string;
    title: string;
    slug: string;
    description: string | null;
    icon_url: string | null;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    estimated_hours: number | null;
    color: string | null;
    blocks: BlockSummary[];
}

export interface BlockSummary {
    id: string;
    title: string;
    slug: string;
    summary: string | null;
    order_index: number;
    estimated_minutes: number;
    isCompleted?: boolean;
    isLocked?: boolean;
}

export interface TrackProgress {
    trackId: string;
    completedBlocks: number;
    totalBlocks: number;
    percentComplete: number;
    currentBlockId: string | null;
}
