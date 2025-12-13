'use server';

/**
 * @fileOverview Generates dynamic content for various website sections using AI.
 *
 * - generateSectionContent - A function to generate content for a specific section.
 * - GenerateSectionContentInput - The input type for the generateSectionContent function.
 * - GenerateSectionContentOutput - The return type for the generateSectionContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSectionContentInputSchema = z.object({
  sectionName: z
    .string()
    .describe('The name of the section for which content needs to be generated (e.g., About, Services, FAQ).'),
});

export type GenerateSectionContentInput = z.infer<typeof GenerateSectionContentInputSchema>;

const GenerateSectionContentOutputSchema = z.object({
  content: z
    .string()
    .describe('The AI-generated content for the specified website section, written in a professional and engaging tone.'),
});

export type GenerateSectionContentOutput = z.infer<typeof GenerateSectionContentOutputSchema>;

export async function generateSectionContent(
  input: GenerateSectionContentInput
): Promise<GenerateSectionContentOutput> {
  return generateSectionContentFlow(input);
}

const generateSectionContentPrompt = ai.definePrompt({
  name: 'generateSectionContentPrompt',
  input: {schema: GenerateSectionContentInputSchema},
  output: {schema: GenerateSectionContentOutputSchema},
  prompt: `You are a content creation expert for a crypto company named Surf Insights.
  Generate content for the {{sectionName}} section of the Surf Insights website.  The content should be engaging to traders, analysts, and builders.
  The content should be informative and encourage the user to explore the rest of the Surf Insights website.
  Format the content as a single paragraph. Focus on brevity and clarity, since website visitors are busy.
  Make sure the content has no grammatical errors.
  `,
});

const generateSectionContentFlow = ai.defineFlow(
  {
    name: 'generateSectionContentFlow',
    inputSchema: GenerateSectionContentInputSchema,
    outputSchema: GenerateSectionContentOutputSchema,
  },
  async input => {
    const {output} = await generateSectionContentPrompt(input);
    return output!;
  }
);
