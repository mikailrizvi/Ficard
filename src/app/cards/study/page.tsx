import { getDueCards } from '@/lib/db/cards';
import StudySession from '@/components/study/StudySession';

export default async function StudyPage() {
    // Fetch due cards from Supabase
    // Note: userId is undefined until auth is implemented - will fetch all cards
    const dueCards = await getDueCards();

    return <StudySession initialCards={dueCards} />;
}
