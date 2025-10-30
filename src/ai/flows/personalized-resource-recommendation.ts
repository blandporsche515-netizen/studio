'use server';

/**
 * @fileOverview Personalized resource recommendation flow.
 *
 * This flow generates personalized recommendations for lessons, challenges, and resources
 * based on user progress, preferences, and goals.
 *
 * @interface PersonalizedResourceRecommendationInput - Input for the recommendation flow.
 * @interface PersonalizedResourceRecommendationOutput - Output of the recommendation flow.
 * @function personalizedResourceRecommendation - Main function to trigger the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedResourceRecommendationInputSchema = z.object({
  userProgress: z.string().describe('The user\'s current progress in the courses.'),
  learningPreferences: z.string().describe('The user\'s preferred learning methods and styles.'),
  userGoals: z.string().describe('The user\'s self-defined learning and development goals.'),
});

export type PersonalizedResourceRecommendationInput = z.infer<
  typeof PersonalizedResourceRecommendationInputSchema
>;

const PersonalizedResourceRecommendationOutputSchema = z.object({
  recommendedLessons: z.array(z.string()).describe('Recommended lessons based on user input.'),
  recommendedChallenges: z.array(z.string()).describe('Recommended challenges for the user.'),
  recommendedResources: z.array(z.string()).describe('Recommended external resources.'),
});

export type PersonalizedResourceRecommendationOutput = z.infer<
  typeof PersonalizedResourceRecommendationOutputSchema
>;

export async function personalizedResourceRecommendation(
  input: PersonalizedResourceRecommendationInput
): Promise<PersonalizedResourceRecommendationOutput> {
  return personalizedResourceRecommendationFlow(input);
}

const personalizedResourceRecommendationPrompt = ai.definePrompt({
  name: 'personalizedResourceRecommendationPrompt',
  input: {schema: PersonalizedResourceRecommendationInputSchema},
  output: {schema: PersonalizedResourceRecommendationOutputSchema},
  prompt: `Based on the user's current progress: {{{userProgress}}},
learning preferences: {{{learningPreferences}}}, and goals: {{{userGoals}}},
recommend relevant lessons, challenges, and external resources to optimize their learning path.

Ensure the recommendations are tailored to their specific needs and will help them achieve their desired outcomes more efficiently.`,
});

const personalizedResourceRecommendationFlow = ai.defineFlow(
  {
    name: 'personalizedResourceRecommendationFlow',
    inputSchema: PersonalizedResourceRecommendationInputSchema,
    outputSchema: PersonalizedResourceRecommendationOutputSchema,
  },
  async input => {
    const {output} = await personalizedResourceRecommendationPrompt(input);
    return output!;
  }
);
