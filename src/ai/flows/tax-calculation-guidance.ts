'use server';

/**
 * @fileOverview An AI agent to guide tax calculations and provide explanations for adjustments.
 *
 * - taxCalculationGuidance - A function that handles the tax calculation and adjustment explanation process.
 * - TaxCalculationGuidanceInput - The input type for the taxCalculationGuidance function.
 * - TaxCalculationGuidanceOutput - The return type for the taxCalculationGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TaxCalculationGuidanceInputSchema = z.object({
  taxCriteria: z
    .string()
    .describe('Predetermined tax criteria and rules provided by the user.'),
  financialData: z.string().describe('Financial data used for tax calculation.'),
  localParticularities: z
    .string()
    .optional()
    .describe('Information about local tax laws and particularities.'),
  discountsCredits: z
    .string()
    .optional()
    .describe('Information about available tax discounts and credits.'),
});
export type TaxCalculationGuidanceInput = z.infer<typeof TaxCalculationGuidanceInputSchema>;

const TaxCalculationGuidanceOutputSchema = z.object({
  calculatedTax: z.number().describe('The calculated tax amount.'),
  adjustmentsExplanation: z
    .string()
    .describe(
      'Clear explanations and reasoning for any adjustments made to the tax calculations.'
    ),
});
export type TaxCalculationGuidanceOutput = z.infer<typeof TaxCalculationGuidanceOutputSchema>;

export async function taxCalculationGuidance(
  input: TaxCalculationGuidanceInput
): Promise<TaxCalculationGuidanceOutput> {
  return taxCalculationGuidanceFlow(input);
}

const taxCalculationGuidancePrompt = ai.definePrompt({
  name: 'taxCalculationGuidancePrompt',
  input: {schema: TaxCalculationGuidanceInputSchema},
  output: {schema: TaxCalculationGuidanceOutputSchema},
  prompt: `You are an AI tax assistant that calculates taxes based on user-defined criteria and explains any adjustments made.

  Tax Criteria: {{{taxCriteria}}}
  Financial Data: {{{financialData}}}
  Local Particularities: {{{localParticularities}}}
  Discounts/Credits: {{{discountsCredits}}}

  Based on the provided tax criteria and financial data, calculate the tax amount. Consider any local particularities and available discounts or credits. Provide a clear explanation for the calculated tax and any adjustments made, including the reasoning behind them.
  Ensure that the explanation is easy to understand and verifiable.

  Output the calculated tax amount and the adjustment explanations.
  `,
});

const taxCalculationGuidanceFlow = ai.defineFlow(
  {
    name: 'taxCalculationGuidanceFlow',
    inputSchema: TaxCalculationGuidanceInputSchema,
    outputSchema: TaxCalculationGuidanceOutputSchema,
  },
  async input => {
    const {output} = await taxCalculationGuidancePrompt(input);
    return output!;
  }
);
