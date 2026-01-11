'use server';
/**
 * @fileOverview An AI-powered consultation tool that provides custom solutions using the provider's product offerings.
 *
 * - getCustomSolution - A function that handles the AI-powered consultation process.
 * - CustomSolutionInput - The input type for the getCustomSolution function.
 * - CustomSolutionOutput - The return type for the getCustomSolution function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomSolutionInputSchema = z.object({
  businessNeeds: z.string().describe('Specific business needs and challenges.'),
  productOfferings: z.string().describe('The product offerings of the cloud provider.'),
});
export type CustomSolutionInput = z.infer<typeof CustomSolutionInputSchema>;

const CustomSolutionOutputSchema = z.object({
  customSolution: z.string().describe('A custom solution tailored to the business needs using the provider products.'),
  keyBenefits: z.string().describe('The key benefits of the solution.'),
});
export type CustomSolutionOutput = z.infer<typeof CustomSolutionOutputSchema>;

export async function getCustomSolution(input: CustomSolutionInput): Promise<CustomSolutionOutput> {
  return getCustomSolutionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customSolutionPrompt',
  input: {schema: CustomSolutionInputSchema},
  output: {schema: CustomSolutionOutputSchema},
  prompt: `You are an AI assistant specializing in crafting custom cloud solutions for enterprise businesses. 

  Based on the client's specific business needs and the cloud provider's product offerings, you will generate a custom solution and highlight its key benefits.

  Business Needs: {{{businessNeeds}}}
  Product Offerings: {{{productOfferings}}}

  Solution:`, // Updated to focus on generating a custom solution based on business needs and product offerings.
});

const getCustomSolutionFlow = ai.defineFlow(
  {
    name: 'getCustomSolutionFlow',
    inputSchema: CustomSolutionInputSchema,
    outputSchema: CustomSolutionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
