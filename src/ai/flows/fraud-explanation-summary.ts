'use server';
/**
 * @fileOverview This file provides a Genkit flow to generate a natural language explanation for flagged fraudulent transactions.
 *
 * - fraudExplanationSummary - A function that generates a natural language explanation for a suspicious transaction.
 * - FraudExplanationInput - The input type for the fraudExplanationSummary function.
 * - FraudExplanationOutput - The return type for the fraudExplanationSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FraudExplanationInputSchema = z.object({
  transactionDetails: z
    .string()
    .describe('Detailed information about a suspicious transaction, including reasons for flagging.'),
});
export type FraudExplanationInput = z.infer<typeof FraudExplanationInputSchema>;

const FraudExplanationOutputSchema = z.object({
  fraudExplanation: z
    .string()
    .describe(
      'A clear, concise, natural language explanation of why the transaction was flagged as fraudulent, highlighting key risk factors and deviations.'
    ),
});
export type FraudExplanationOutput = z.infer<typeof FraudExplanationOutputSchema>;

export async function fraudExplanationSummary(
  input: FraudExplanationInput
): Promise<FraudExplanationOutput> {
  return fraudExplanationFlow(input);
}

const fraudExplanationPrompt = ai.definePrompt({
  name: 'fraudExplanationPrompt',
  input: {schema: FraudExplanationInputSchema},
  output: {schema: FraudExplanationOutputSchema},
  prompt: `You are an expert fraud analyst. Your task is to provide a clear, concise, natural language explanation for why a given transaction was flagged as fraudulent. Highlight the key risk factors and deviations from normal behavior that led to the flagging.

Transaction Details: {{{transactionDetails}}}`,
});

const fraudExplanationFlow = ai.defineFlow(
  {
    name: 'fraudExplanationFlow',
    inputSchema: FraudExplanationInputSchema,
    outputSchema: FraudExplanationOutputSchema,
  },
  async input => {
    const {output} = await fraudExplanationPrompt(input);
    return output!;
  }
);
