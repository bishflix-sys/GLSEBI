// Summarize Legal Text Flow
'use server';

/**
 * @fileOverview Summarizes legal text related to land management.
 *
 * - summarizeLegalText - A function that summarizes legal text.
 * - SummarizeLegalTextInput - The input type for the summarizeLegalText function.
 * - SummarizeLegalTextOutput - The return type for the summarizeLegalText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeLegalTextInputSchema = z.object({
  legalText: z
    .string()
    .describe('The legal text to summarize.'),
});

export type SummarizeLegalTextInput = z.infer<typeof SummarizeLegalTextInputSchema>;

const SummarizeLegalTextOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the legal text.'),
});

export type SummarizeLegalTextOutput = z.infer<typeof SummarizeLegalTextOutputSchema>;

export async function summarizeLegalText(input: SummarizeLegalTextInput): Promise<SummarizeLegalTextOutput> {
  return summarizeLegalTextFlow(input);
}

const summarizeLegalTextPrompt = ai.definePrompt({
  name: 'summarizeLegalTextPrompt',
  input: {schema: SummarizeLegalTextInputSchema},
  output: {schema: SummarizeLegalTextOutputSchema},
  prompt: `Summarize the following legal text related to land management:

{{{legalText}}}

Provide a concise summary of the key points and obligations.`,
});

const summarizeLegalTextFlow = ai.defineFlow(
  {
    name: 'summarizeLegalTextFlow',
    inputSchema: SummarizeLegalTextInputSchema,
    outputSchema: SummarizeLegalTextOutputSchema,
  },
  async input => {
    const {output} = await summarizeLegalTextPrompt(input);
    return output!;
  }
);
