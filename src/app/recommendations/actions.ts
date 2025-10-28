'use server';

import { 
  getPersonalizedGameRecommendations, 
  type PersonalizedGameRecommendationsInput,
  type PersonalizedGameRecommendationsOutput
} from '@/ai/flows/personalized-game-recommendations';

interface ActionResult {
    success: boolean;
    data?: PersonalizedGameRecommendationsOutput;
    error?: string;
}

export async function handleGetRecommendations(input: PersonalizedGameRecommendationsInput): Promise<ActionResult> {
    try {
        const recommendations = await getPersonalizedGameRecommendations(input);
        if (!recommendations?.recommendations || recommendations.recommendations.length === 0) {
            return { success: false, error: "The AI couldn't find any recommendations based on the provided data. Try adding more games to your wishlist!" };
        }
        return { success: true, data: recommendations };
    } catch (error) {
        console.error("Error getting personalized recommendations:", error);
        return { success: false, error: 'Failed to communicate with the recommendation service. Please try again later.' };
    }
}
