'use server';

/**
 * @fileOverview AI-powered project proposal tool that tailors website structure suggestions based on client inputs.
 *
 * - suggestProjectStructure - A function that handles the project proposal process.
 * - SuggestProjectStructureInput - The input type for the suggestProjectStructure function.
 * - SuggestProjectStructureOutput - The return type for the suggestProjectStructure function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProjectStructureInputSchema = z.object({
  industry: z.string().describe('The industry of the client\.'),
  keyProductsServices: z.string().describe('The key products and services offered by the client\.'),
  goals: z.string().describe('The goals the client wants to achieve with the website\.'),
});
export type SuggestProjectStructureInput = z.infer<typeof SuggestProjectStructureInputSchema>;

const SuggestProjectStructureOutputSchema = z.object({
  websiteStructureSuggestion: z
    .string()
    .describe('A detailed suggestion for the website structure, including page names and their purpose\.'),
});
export type SuggestProjectStructureOutput = z.infer<typeof SuggestProjectStructureOutputSchema>;

export async function suggestProjectStructure(input: SuggestProjectStructureInput): Promise<SuggestProjectStructureOutput> {
  return suggestProjectStructureFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProjectStructurePrompt',
  input: {schema: SuggestProjectStructureInputSchema},
  output: {schema: SuggestProjectStructureOutputSchema},
  prompt: `You are an expert web design consultant. A prospective client has provided information about their business. Based on this information, suggest a website structure tailored to their specific needs.\n\nIndustry: {{{industry}}}\nKey Products/Services: {{{keyProductsServices}}}\nGoals: {{{goals}}}\n\nConsider the industry, products/services, and goals to recommend a website structure that includes relevant pages and their purpose. Be detailed in your suggestions.\n`,
});

const suggestProjectStructureFlow = ai.defineFlow(
  {
    name: 'suggestProjectStructureFlow',
    inputSchema: SuggestProjectStructureInputSchema,
    outputSchema: SuggestProjectStructureOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
