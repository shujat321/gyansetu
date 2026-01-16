'use server';
/**
 * @fileOverview Generates flashcards from PPT files.
 *
 * - generateFlashcardsFromPPT - A function that generates flashcards from a PPT file.
 * - GenerateFlashcardsFromPPTInput - The input type for the generateFlashcardsFromPPT function.
 * - GenerateFlashcardsFromPPTOutput - The return type for the generateFlashcardsFromPPT function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFlashcardsFromPPTInputSchema = z.object({
  pptDataUri: z
    .string()
    .describe(
      "The PPT file, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateFlashcardsFromPPTInput = z.infer<typeof GenerateFlashcardsFromPPTInputSchema>;

const GenerateFlashcardsFromPPTOutputSchema = z.object({
  flashcards: z.array(
    z.object({
      front: z.string().describe('The question or term on the front of the flashcard.'),
      back: z.string().describe('The answer or definition on the back of the flashcard.'),
    })
  ).describe('An array of flashcards generated from the PPT file.'),
});
export type GenerateFlashcardsFromPPTOutput = z.infer<typeof GenerateFlashcardsFromPPTOutputSchema>;

export async function generateFlashcardsFromPPT(input: GenerateFlashcardsFromPPTInput): Promise<GenerateFlashcardsFromPPTOutput> {
  return generateFlashcardsFromPPTFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFlashcardsFromPPTPrompt',
  input: {schema: GenerateFlashcardsFromPPTInputSchema},
  output: {schema: GenerateFlashcardsFromPPTOutputSchema},
  prompt: `You are an expert educator who can create effective flashcards from lecture slides.

  Given the content of a PPT presentation, generate a set of flashcards to help students review the key concepts.
  The PPT content is provided as a data URI. Extract the key terms, definitions, and concepts, and create flashcards with clear and concise questions and answers.

  PPT Content: {{media url=pptDataUri}}

  Ensure that the flashcards cover the most important information and are suitable for quick review and memorization.
  Return the flashcards as a JSON array of objects, where each object has a 'front' and 'back' field.
  `,
});

const generateFlashcardsFromPPTFlow = ai.defineFlow(
  {
    name: 'generateFlashcardsFromPPTFlow',
    inputSchema: GenerateFlashcardsFromPPTInputSchema,
    outputSchema: GenerateFlashcardsFromPPTOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
