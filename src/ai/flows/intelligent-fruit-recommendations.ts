'use server';

/**
 * @fileOverview Provides intelligent fruit recommendations based on user order history.
 *
 * - `getFruitRecommendations` - A function that takes a user's order history and returns a list of recommended fruits.
 * - `FruitRecommendationsInput` - The input type for the `getFruitRecommendations` function.
 * - `FruitRecommendationsOutput` - The return type for the `getFruitRecommendations` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FruitRecommendationsInputSchema = z.object({
  orderHistory: z
    .string()
    .describe("The user's past order history as a string, including fruit names and quantities."),
});
export type FruitRecommendationsInput = z.infer<typeof FruitRecommendationsInputSchema>;

const FruitRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A list of recommended fruits based on the order history.'),
});
export type FruitRecommendationsOutput = z.infer<typeof FruitRecommendationsOutputSchema>;

export async function getFruitRecommendations(
  input: FruitRecommendationsInput
): Promise<FruitRecommendationsOutput> {
  return fruitRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'fruitRecommendationsPrompt',
  input: {schema: FruitRecommendationsInputSchema},
  output: {schema: FruitRecommendationsOutputSchema},
  prompt: `Based on the following order history: {{{orderHistory}}}, recommend some fruits the user might like.  Consider the types of fruits they have ordered in the past, and suggest similar or complementary fruits. Provide the output as a simple list of fruits.`, // Updated the Handlebars templating to use triple braces.
});

const fruitRecommendationsFlow = ai.defineFlow(
  {
    name: 'fruitRecommendationsFlow',
    inputSchema: FruitRecommendationsInputSchema,
    outputSchema: FruitRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
