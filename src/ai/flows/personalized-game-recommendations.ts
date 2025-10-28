'use server';

/**
 * @fileOverview A personalized game recommendation AI agent.
 *
 * - getPersonalizedGameRecommendations - A function that handles the personalized game recommendation process.
 * - PersonalizedGameRecommendationsInput - The input type for the getPersonalizedGameRecommendations function.
 * - PersonalizedGameRecommendationsOutput - The return type for the getPersonalizedGameRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedGameRecommendationsInputSchema = z.object({
  purchaseHistory: z
    .array(z.string())
    .describe('A list of game titles the user has purchased.'),
  wishlist: z.array(z.string()).describe('A list of game titles the user has added to their wishlist.'),
  viewingBehavior: z
    .array(z.string())
    .describe('A list of game titles the user has recently viewed.'),
});
export type PersonalizedGameRecommendationsInput = z.infer<typeof PersonalizedGameRecommendationsInputSchema>;

const PersonalizedGameRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('A list of personalized game recommendations based on the user data.'),
  reasoning: z.string().describe('The reasoning behind the recommendations.'),
});
export type PersonalizedGameRecommendationsOutput = z.infer<typeof PersonalizedGameRecommendationsOutputSchema>;

export async function getPersonalizedGameRecommendations(
  input: PersonalizedGameRecommendationsInput
): Promise<PersonalizedGameRecommendationsOutput> {
  return personalizedGameRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedGameRecommendationsPrompt',
  input: {schema: PersonalizedGameRecommendationsInputSchema},
  output: {schema: PersonalizedGameRecommendationsOutputSchema},
  prompt: `You are a game recommendation expert. Based on the user's purchase history, wishlist, and viewing behavior, you will provide personalized game recommendations.

Purchase History: {{#if purchaseHistory}}{{{purchaseHistory}}}{{else}}None{{/if}}
Wishlist: {{#if wishlist}}{{{wishlist}}}{{else}}None{{/if}}
Viewing Behavior: {{#if viewingBehavior}}{{{viewingBehavior}}}{{else}}None{{/if}}

Consider these factors when making recommendations. Explain the reasoning behind each recommendation.

Output the recommendations and reasoning in a structured format.
`,
});

const personalizedGameRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedGameRecommendationsFlow',
    inputSchema: PersonalizedGameRecommendationsInputSchema,
    outputSchema: PersonalizedGameRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
