import { createClient } from '@/lib/supabase/server';
import type { Track, Block } from '@/types/database';

export interface TrackWithProgress extends Track {
    totalBlocks: number;
    completedBlocks: number;
    progressPercent: number;
    blocks?: Block[];
}

/**
 * Fetch all active tracks
 */
export async function getTracks(): Promise<Track[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('tracks')
        .select('*')
        .eq('is_active', true)
        .order('title');

    if (error) {
        console.error('Error fetching tracks:', error);
        return [];
    }

    return data || [];
}

/**
 * Fetch a single track by slug with its blocks
 */
export async function getTrackBySlug(slug: string): Promise<TrackWithProgress | null> {
    const supabase = await createClient();

    const { data: track, error: trackError } = await supabase
        .from('tracks')
        .select('*')
        .eq('slug', slug)
        .eq('is_active', true)
        .single();

    if (trackError || !track) {
        console.error('Error fetching track:', trackError);
        return null;
    }

    const { data: blocks, error: blocksError } = await supabase
        .from('blocks')
        .select('*')
        .eq('track_id', track.id)
        .order('order_index');

    if (blocksError) {
        console.error('Error fetching blocks:', blocksError);
    }

    return {
        ...track,
        blocks: blocks || [],
        totalBlocks: blocks?.length || 0,
        completedBlocks: 0, // Will be calculated with user progress
        progressPercent: 0,
    };
}

/**
 * Fetch all tracks with progress for a user
 */
export async function getTracksWithProgress(userId?: string): Promise<TrackWithProgress[]> {
    const supabase = await createClient();

    // Fetch all tracks
    const { data: tracks, error: tracksError } = await supabase
        .from('tracks')
        .select('*')
        .eq('is_active', true)
        .order('title');

    if (tracksError || !tracks) {
        console.error('Error fetching tracks:', tracksError);
        return [];
    }

    // Fetch block counts per track
    const { data: blockCounts, error: blockError } = await supabase
        .from('blocks')
        .select('track_id');

    if (blockError) {
        console.error('Error fetching blocks:', blockError);
    }

    // Count blocks per track
    const blockCountMap = new Map<string, number>();
    blockCounts?.forEach((block) => {
        const count = blockCountMap.get(block.track_id) || 0;
        blockCountMap.set(block.track_id, count + 1);
    });

    // If user is provided, fetch their progress
    let completedMap = new Map<string, number>();
    if (userId) {
        const { data: progress } = await supabase
            .from('user_block_progress')
            .select('block_id, blocks!inner(track_id)')
            .eq('user_id', userId)
            .eq('status', 'completed');

        if (progress) {
            progress.forEach((p: { blocks: { track_id: string } }) => {
                const trackId = p.blocks.track_id;
                const count = completedMap.get(trackId) || 0;
                completedMap.set(trackId, count + 1);
            });
        }
    }

    return tracks.map((track) => {
        const totalBlocks = blockCountMap.get(track.id) || 0;
        const completedBlocks = completedMap.get(track.id) || 0;
        const progressPercent = totalBlocks > 0 
            ? Math.round((completedBlocks / totalBlocks) * 100) 
            : 0;

        return {
            ...track,
            totalBlocks,
            completedBlocks,
            progressPercent,
        };
    });
}
