'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating crypto insights.
 *
 * - generateCryptoInsights - A function that generates crypto insights.
 * - CryptoInsightsInput - The input type for the generateCryptoInsights function.
 * - CryptoInsightsOutput - The return type for the generateCryptoInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CryptoInsightsInputSchema = z.object({
  query: z
    .string()
    .describe('The query for crypto insights, e.g., \'market trends for Bitcoin\''),
});
export type CryptoInsightsInput = z.infer<typeof CryptoInsightsInputSchema>;

const CryptoInsightsOutputSchema = z.object({
  insights: z.string().describe('The generated crypto insights.'),
});
export type CryptoInsightsOutput = z.infer<typeof CryptoInsightsOutputSchema>;

export async function generateCryptoInsights(input: CryptoInsightsInput): Promise<CryptoInsightsOutput> {
  return generateCryptoInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cryptoInsightsPrompt',
  input: {schema: CryptoInsightsInputSchema},
  output: {schema: CryptoInsightsOutputSchema},
  prompt: `You are an AI assistant specializing in providing crypto insights.

  Based on the user's query, generate a summary of insights from various crypto data sources to help the user quickly understand market trends and make informed decisions.

  Query: {{{query}}}
  `,
});

const generateCryptoInsightsFlow = ai.defineFlow(
  {
    name: 'generateCryptoInsightsFlow',
    inputSchema: CryptoInsightsInputSchema,
    outputSchema: CryptoInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
