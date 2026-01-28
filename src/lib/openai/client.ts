import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export default openai;

/**
 * Generate flashcards from lesson content
 */
export async function generateFlashcards(
    lessonContent: string,
    topic: string,
    count: number = 5
): Promise<{ front: string; back: string }[]> {
    const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
            {
                role: 'system',
                content: `You are an expert finance educator. Generate exactly ${count} flashcards from the provided lesson content. 
Each flashcard should test a key concept, definition, or formula.
Return your response as a JSON array with objects containing "front" (question) and "back" (answer) properties.
Keep questions clear and concise. Answers should be comprehensive but not overly long.`,
            },
            {
                role: 'user',
                content: `Topic: ${topic}\n\nLesson Content:\n${lessonContent}`,
            },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
    });

    const content = response.choices[0].message.content;
    if (!content) return [];

    try {
        const parsed = JSON.parse(content);
        return parsed.flashcards || parsed.cards || [];
    } catch {
        return [];
    }
}

/**
 * Enhance lesson content with AI personalization
 */
export async function enhanceLessonContent(
    staticContent: string,
    userPreferences: Record<string, unknown> = {},
    previousContext: string = ''
): Promise<string> {
    const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
            {
                role: 'system',
                content: `You are an engaging finance tutor. Your job is to take static lesson content and make it more interactive and personalized.
- Add engaging explanations and real-world examples
- Use analogies to explain complex concepts
- Include thought-provoking questions to encourage active learning
- Maintain the core information but make it more digestible
- Format output in Markdown with clear headings and sections`,
            },
            {
                role: 'user',
                content: `User preferences: ${JSON.stringify(userPreferences)}
Previous context: ${previousContext}

Please enhance this lesson:
${staticContent}`,
            },
        ],
        temperature: 0.8,
    });

    return response.choices[0].message.content || staticContent;
}
